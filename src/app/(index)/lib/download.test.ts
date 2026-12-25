import {afterEach,describe,expect,it,vi} from "vitest";
import {downloadStandalone,trackDownload} from "./download";

afterEach(()=>vi.unstubAllGlobals());
describe("native standalone downloads",()=>{
  it("checks availability with HEAD, streams through a native link, and tracks the download",async()=>{
    const readBody=vi.fn(()=>{throw new Error("large file must not be buffered in JavaScript");});
    const fetcher=vi.fn(async()=>({ok:true,text:readBody,blob:readBody,arrayBuffer:readBody}));
    const anchor={href:"",download:"",click:vi.fn(),remove:vi.fn()};
    const append=vi.fn();
    vi.stubGlobal("fetch",fetcher);
    vi.stubGlobal("document",{createElement:()=>anchor,body:{appendChild:append}});
    await downloadStandalone("koji");
    expect(fetcher.mock.calls).toEqual([
      ["/api/downloads/koji",{method:"HEAD"}],
      ["/api/downloads/koji",{method:"POST",keepalive:true}],
    ]);
    expect(anchor.href).toBe("/api/downloads/koji");
    expect(anchor.download).toBe("koji.html");
    expect(anchor.click).toHaveBeenCalledOnce();
    expect(anchor.remove).toHaveBeenCalledOnce();
    expect(readBody).not.toHaveBeenCalled();
  });
  it("does not start or track a download when the file is unavailable",async()=>{
    const create=vi.fn();
    const fetcher=vi.fn(async()=>({ok:false}));
    vi.stubGlobal("fetch",fetcher);
    vi.stubGlobal("document",{createElement:create});
    await expect(downloadStandalone("koji")).rejects.toThrow(/unavailable/i);
    expect(create).not.toHaveBeenCalled();
    expect(fetcher).toHaveBeenCalledOnce();
  });
  it("marks the counts as changed only once the server confirms the download",async()=>{
    const setItem=vi.fn();
    vi.stubGlobal("localStorage",{getItem:()=>null,setItem});
    let answer!:(response:{ok:boolean})=>void;
    vi.stubGlobal("fetch",vi.fn(()=>new Promise((resolve)=>{answer=resolve;})));
    trackDownload("koji");
    await Promise.resolve();
    expect(setItem).not.toHaveBeenCalled();
    answer({ok:true});
    await vi.waitFor(()=>expect(setItem).toHaveBeenCalledExactlyOnceWith("olp-fresh-downloads",expect.stringMatching(/^\d+$/)));
  });
  it.each([
    ["refused",()=>Promise.resolve({ok:false})],
    ["lost",()=>Promise.reject(new TypeError("Failed to fetch"))],
  ])("does not mark the counts as changed when tracking is %s",async(_,send)=>{
    const setItem=vi.fn();
    vi.stubGlobal("localStorage",{getItem:()=>null,setItem});
    vi.stubGlobal("fetch",vi.fn(send));
    trackDownload("koji");
    await new Promise((resolve)=>setTimeout(resolve,0));
    expect(setItem).not.toHaveBeenCalled();
  });
  it("appends ?ai_source= to the single tracking request when an unexpired AI source is stored",()=>{
    const fetcher=vi.fn(async()=>({ok:true}));
    vi.stubGlobal("fetch",fetcher);
    const stored=JSON.stringify({source:"chatgpt",expiresAt:Date.now()+60_000});
    vi.stubGlobal("localStorage",{getItem:(key:string)=>key==="olp:ai-source"?stored:null,setItem:vi.fn(),removeItem:vi.fn()});
    trackDownload("koji");
    expect(fetcher).toHaveBeenCalledExactlyOnceWith("/api/downloads/koji?ai_source=chatgpt",{method:"POST",keepalive:true});
  });
  it("neither tracks nor marks downloads on localhost",()=>{
    const fetcher=vi.fn();
    vi.stubGlobal("fetch",fetcher);
    const setItem=vi.fn();
    vi.stubGlobal("localStorage",{getItem:()=>null,setItem});
    vi.stubGlobal("window",{location:{hostname:"localhost"}});
    trackDownload("cinder");
    expect(fetcher).not.toHaveBeenCalled();
    expect(setItem).not.toHaveBeenCalled();
  });
});

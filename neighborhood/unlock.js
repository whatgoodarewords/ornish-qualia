(() => {
  "use strict";
  const endpoint = "https://bahia-coast-atlas.forestfriendsorders.chatgpt.site/unlock";
  const input = document.querySelector("input");
  const form = document.querySelector("form");
  const button = form.querySelector("button");
  const message = document.querySelector("#message");
  const encoder = new TextEncoder();
  const importKey = text => {
    if (!/^[a-f0-9]{64}$/.test(text)) throw Error("Invalid grant");
    const bytes = Uint8Array.from(text.match(/../g), pair => parseInt(pair,16));
    return crypto.subtle.importKey("raw",bytes,"AES-GCM",false,["decrypt"]);
  };
  async function read(path,key) {
    const res=await fetch(path, {credentials:"omit",redirect:"error",signal:AbortSignal.timeout(45000)});
    if(!res.ok) throw Error("File unavailable");
    const data = new Uint8Array(await res.arrayBuffer());
    return crypto.subtle.decrypt({
      name:"AES-GCM", iv:data.subarray(0,12), additionalData:encoder.encode(path)
    }, key, data.subarray(12));
  }
  if (!window.crypto?.subtle || !window.DecompressionStream) {
    message.textContent="Open this link in a recent browser over HTTPS.";
    return;
  }
  button.disabled=false;
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if(button.disabled || !input.value) return;
    message.textContent="";
    input.readOnly=button.disabled=true;
    button.textContent="Opening…";
    try {
      const res=await fetch(endpoint,{
        method:"POST",credentials:"omit",cache:"no-store",redirect:"error",
        referrerPolicy:"no-referrer",body:input.value,signal:AbortSignal.timeout(18000)
      });
      if(res.status===401 || res.status===429){
        message.textContent=res.status===401?"Incorrect password. Try again.":"Too many attempts. Try again in five minutes.";
        input.value="";
        return;
      }
      if(!res.ok)throw Error("Unavailable");
      const {file,key,media}=await res.json();
      if(file!=="a" && file!=="b")throw Error("Invalid grant");
      const packed=await read(file+".bin",await importKey(key));
      const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream("gzip"));
      const html=await new Response(stream).text();
      const mediaKey=await importKey(media);
      input.value="";
      // The decrypted document exists only in this tab. Reloading locks it.
      document.open();
      window.readAtlasMedia=path=>read(path,mediaKey);
      document.write(html);
      document.close();
    } catch {
      message.textContent=navigator.onLine?"Couldn’t open the map. Please try again.":"You’re offline. Reconnect and try again.";
    } finally {
      if(input.isConnected){
        button.textContent="Open map";
        input.readOnly=button.disabled=false;
        input.focus();
      }
    }
  });
})();

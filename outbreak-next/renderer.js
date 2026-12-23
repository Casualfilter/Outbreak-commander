// Optional post-processing. Direct rendering remains the default and fallback.
export function createRenderPipeline(renderer,scene,camera){
 let composer=null, pending=false, failed=false, width=0,height=0,ratio=0;
 const params=new URLSearchParams(location.search), ao=params.get('ao')==='1', enabled=ao||params.get('post')==='1';
 async function initialize(){
  pending=true;
  try{
   const [{EffectComposer},{RenderPass},{OutputPass}]=await Promise.all([
    import('three/addons/postprocessing/EffectComposer.js'),
    import('three/addons/postprocessing/RenderPass.js'),
    import('three/addons/postprocessing/OutputPass.js')]);
   const c=new EffectComposer(renderer);c.addPass(new RenderPass(scene,camera));if(ao){try{const {GTAOPass}=await import('three/addons/postprocessing/GTAOPass.js');const pass=new GTAOPass(scene,camera,Math.max(1,innerWidth),Math.max(1,innerHeight));c.addPass(pass);}catch(e){console.warn('GTAO unavailable',e);}}c.addPass(new OutputPass());composer=c;
  }catch(e){failed=true;console.warn('Post-processing unavailable',e);}
  finally{pending=false;}
 }
 return {render(prefs,benchmark){
  if(!enabled||benchmark||prefs.batterySaver||prefs.quality==='low'||failed){renderer.render(scene,camera);return;}
  if(!composer){if(!pending)initialize();renderer.render(scene,camera);return;}
  try{const w=innerWidth,h=innerHeight,p=renderer.getPixelRatio();if(w!==width||h!==height||p!==ratio){composer.setPixelRatio(p);composer.setSize(w,h);width=w;height=h;ratio=p;}composer.render();}
  catch(e){failed=true;renderer.setRenderTarget(null);renderer.render(scene,camera);console.warn('Post-processing disabled',e);}
 }};
}

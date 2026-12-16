import sys, os
KIT = os.environ.get('KIT') or os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
W = sys.argv[1]  
src=open(os.path.join(KIT,'engine_main.js')).read().split('\n')
head='\n'.join(src[:124]); rest='\n'.join(src)
i_clouds=rest.index('// ---------- clouds around everything'); i_ws=rest.index('function worldState('); i_da=rest.index('function drawActors(')
# aurora in the sky shader
head=head.replace("stars: { value: 0 }, moon: { value: 0 } };","stars: { value: 0 }, moon: { value: 0 }, aur: { value: 0 }, uTs: { value: 0 } };")
head=head.replace("uniform float sunSize, stars, moon; varying vec3 vP;","uniform float sunSize, stars, moon, aur, uTs; varying vec3 vP;")
head=head.replace("      gl_FragColor = vec4(c,1.); }`,","""      if (aur > 0.) { float an = atan(vP.z, vP.x); float w1 = sin(an*5. + 2.2*sin(an*2.3 + uTs*.35) + uTs*.25); float band = smoothstep(.35, 1., w1*.5+.5);
        float hh = h + .06*sin(an*9. + uTs*.6); float vert = smoothstep(.06, .2, hh) * (1. - smoothstep(.22, .62, hh)); float streak = .55 + .45*sin(an*150. + uTs*1.3 + sin(an*40.)*3.);
        vec3 ac = mix(vec3(.15,1.,.55), vec3(.75,.35,1.), smoothstep(.2, .5, hh)); c += ac * band * vert * streak * aur * 1.25; }
      gl_FragColor = vec4(c,1.); }`,""")
assert 'aur > 0.' in head
common=open(os.path.join(KIT,'w_common.js')).read()
w=open('web/'+W).read(); st=open('web/w_state.js').read(); ws=open('web/w_ws.js').read()
mid=rest[i_clouds:i_ws]
mid=mid.replace("const SUMMER = new THREE.Color('#5f8a3a'), WINTER_C = new THREE.Color('#9a7a5a');","")
tail=rest[i_da:]

out=head+'\n'+common+'\n'+w+'\n'+st+'\n'+mid+ws+'\n'+tail
out=out.replace("skyU.moon.value = L.moon ? 1 : 0;","skyU.moon.value = L.moon ? 1 : 0; skyU.aur.value = L.aurora || 0;") if "skyU.moon.value = L.moon ? 1 : 0;" in out else out
# INKFIX: planar-aware depth edges (no ink on grazing ground)
a='e = max(e, smoothstep(.006, .02, (ds - d)/d));'
assert a in out
out=out.replace(a,'float ds2 = texture2D(nd, uv-o).a; if (ds2 <= 0.) ds2 = 1e4; float jj = (1. - d/ds) - max(0., d/ds2 - 1.); e = max(e, smoothstep(.006, .02, jj));')
import importlib.util as _u; _s=_u.spec_from_file_location('hq',os.path.join(KIT,'hq.py')); hq=_u.module_from_spec(_s); _s.loader.exec_module(hq); out=hq.patch(out); _s2=_u.spec_from_file_location('lk',os.path.join(KIT,'lookv2.py')); lk=_u.module_from_spec(_s2); _s2.loader.exec_module(lk); out=lk.patch(out); _s3=_u.spec_from_file_location('ck',os.path.join(KIT,'checkpatch.py')); ck=_u.module_from_spec(_s3); _s3.loader.exec_module(ck); out=ck.patch(out)
open('web/main.js','w').write(out)
print('built', len(out))
# characters: toon.js = toonbase.js + roman.js (always regenerate)
open('web/toon.js','w').write(open('web/toonbase.js').read()+'\n'+open('web/roman.js').read()); print('built toon.js')

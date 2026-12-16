import sys
W = sys.argv[1]  # world file
src=open('../engine_main.js').read().split('\n')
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
common=open('../w_common.js').read()
w=open('web/'+W).read(); st=open('web/w_state.js').read(); ws=open('web/w_ws.js').read()
mid=rest[i_clouds:i_ws]
mid=mid.replace("const SUMMER = new THREE.Color('#5f8a3a'), WINTER_C = new THREE.Color('#9a7a5a');","")
tail=rest[i_da:]

out=head+'\n'+common+'\n'+w+'\n'+st+'\n'+mid+ws+'\n'+tail
out=out.replace("skyU.moon.value = L.moon ? 1 : 0;","skyU.moon.value = L.moon ? 1 : 0; skyU.aur.value = L.aurora || 0;") if "skyU.moon.value = L.moon ? 1 : 0;" in out else out
open('web/main.js','w').write(out)
print('built', len(out))

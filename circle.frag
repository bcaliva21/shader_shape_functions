#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

float circle(in vec2 _st, in float _radius){
    vec2 dist = _st-vec2(0.5);
	return 1.-smoothstep(_radius-(_radius*0.01),
                         _radius+(_radius*0.01),
                         dot(dist,dist)*4.0);
}

void main() {
	vec2 st = gl_FragCoord.xy/u_resolution;
	
	vec3 color = max(
		vec3(circle(st, 0.25))*vec3(1.,0.,0.),
		vec3(circle(st+.25, 0.25))*vec3(0.,1.,0.)
	);
		color = max(color,
			vec3(circle(st-.25, 0.25))*vec3(0.,0.,1.));
		color = max(color,
			vec3(circle(vec2(st.x+.25, st.y-.25), 0.25))*vec3(.5,.5,.5));
		color = max(color,
			vec3(circle(vec2(st.x-.25, st.y+.25), 0.25))*vec3(0.,1.,1.));
		color = max(color, 
			vec3(circle(st, .0125))*sin(vec3(0.,u_time*2.,0.)));

	gl_FragColor = vec4(color, 1.);
}


#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

// sideLength > .4 begin to look like a circle
vec3 rigid_square(vec2 st, float sideLength) {
	vec2 bottom_left = smoothstep(0., sideLength, st);
	vec2 top_right = smoothstep(0., sideLength, 1. - st);

	float pct = bottom_left.x * bottom_left.y * top_right.x * top_right.y;
	return vec3(pct);
}

void main() {
	vec2 st = gl_FragCoord.xy/u_resolution.xy;
	vec3 color = vec3(0.);

	color = rigid_square(st, 0.2);
	gl_FragColor = vec4(color, 1.);
}


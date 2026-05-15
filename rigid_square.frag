#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

vec3 rigid_square_floor(vec2 st, float sideLength) {
	vec2 bottom_left = 1. + floor(st - vec2(sideLength));
	vec2 top_right = 1. - floor(st + vec2(sideLength));

	float pct = bottom_left.x * bottom_left.y * top_right.x * top_right.y;
	return vec3(pct);
}

vec3 rigid_square_step(vec2 st, float sideLength) {
	vec2 bottom_left = step(vec2(sideLength), st);
	vec2 top_right = step(vec2(sideLength), 1. - st);

	float pct = bottom_left.x * bottom_left.y * top_right.x * top_right.y;
	return vec3(pct);
}

void main() {
	vec2 st = gl_FragCoord.xy/u_resolution.xy;
	vec3 color = vec3(0.);

	color = rigid_square_step(st, 0.1);
	gl_FragColor = vec4(color, 1.);
}


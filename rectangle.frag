#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

vec3 rectangle(vec2 st, float sideLengthOne, float sideLengthTwo) {
	vec2 bottom = 1. + floor(st - vec2(sideLengthOne));
	vec2 top_right = 1. - floor(st + vec2(sideLengthOne));
	vec2 top = 1. - floor(st + vec2(sideLengthTwo));
	vec2 bottom_left = 1. + floor(st - vec2(sideLengthTwo));

	return vec3(bottom.x * top_right.x * bottom_left.y * top.y);
}

void main() {
	vec2 st = gl_FragCoord.xy/u_resolution.xy;
	vec3 color = vec3(0.);

	color = rectangle(st, 0.3, 0.2);
	gl_FragColor = vec4(color, 1.);
}


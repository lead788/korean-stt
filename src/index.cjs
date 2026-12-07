'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	transcribeAudio: { path: "/rest/stt", method: "POST" },
};

/** 오디오 텍스트 변환 */
function transcribeAudio(input, options) {
	return request(OPS.transcribeAudio, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		transcribeAudio: bind(transcribeAudio),
	};
}

module.exports = transcribeAudio;
module.exports.default = transcribeAudio;
Object.assign(module.exports, { transcribeAudio, createClient, ApickError });

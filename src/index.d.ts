export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface TranscribeAudioInput {
	/** 텍스트로 바꿀 음성 파일 한 개입니다(mp3, wmv, wav). */
	audio: Buffer | Uint8Array | Blob | { path: string };
	/** 음성의 언어 코드입니다. 생략하면 `ko`입니다. `auto`는 자동 감지이며, 실제 언어와 다르게 지정하면 결과가 부정확해집니다. */
	language?: string;
	/** 무음·음악·잡음 구간에 실제로 말하지 않은 문구가 섞였을 때의 처리입니다. `flag`: 의심 구간에 `suspect: true` 표시, `remove`: 의심 구간을 결과에서 빼고 `text`를 다시 구성. 생략하면 처리하지 않습니다. */
	artifact_filter?: string;
}
/** 오디오 텍스트 변환 */
export function transcribeAudio(input: TranscribeAudioInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	transcribeAudio(input: TranscribeAudioInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof transcribeAudio;
export default main;

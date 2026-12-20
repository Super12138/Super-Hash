import { Estimation } from "arrival-time";
import {
    createMD5,
    createSHA1,
    createSHA256,
    createSHA3,
    createSHA384,
    createSHA512,
    type IHasher,
} from "hash-wasm";

import { Algorithms } from "@/interfaces/Algorithms";
import type { MainPostData, WorkerPostData } from "@/interfaces/WorkerMessage";
import { WorkerResult } from "@/interfaces/WorkerResults";

const TAG = "[FileWorker]";
const estimation = new Estimation();

let hasher: IHasher | null = null;
let hashingAlgorithm: Algorithms | null = null;

function getHasher(algorithm: Algorithms) {
    switch (algorithm) {
        case Algorithms.MD5:
            return createMD5();
        case Algorithms.SHA1:
            return createSHA1();
        case Algorithms.SHA3:
            return createSHA3();
        case Algorithms.SHA256:
            return createSHA256();
        case Algorithms.SHA384:
            return createSHA384();
        case Algorithms.SHA512:
            return createSHA512();
        default:
            throw new Error(`${TAG} Unknown or unsupported hashing algorithm: ${algorithm}`);
    }
}

self.onmessage = async (ev: MessageEvent) => {
    const { file, algorithm }: MainPostData = ev.data;

    if (hasher) {
        if (hashingAlgorithm !== algorithm) {
            console.log(
                `${TAG} Algorithm changed (${hashingAlgorithm} -> ${algorithm}), recreating hasher.`
            );
            hasher = await getHasher(algorithm);
            hashingAlgorithm = algorithm;
        } else {
            console.log(`${TAG} Reusing existing hasher (${algorithm}).`);
        }
        hasher.init();
    } else {
        console.log(`${TAG} Creating new hasher (${algorithm}).`);
        hasher = await getHasher(algorithm);
        hashingAlgorithm = algorithm;
    }

    const reader = file.stream().getReader();
    let loadedBytes = 0;

    estimation.reset();

    console.log(`${TAG} Start reading.`);
    while (true) {
        const { done, value } = await reader.read();

        if (done) {
            console.log(`${TAG} Stream reading finished.`);
            break;
        }

        hasher.update(value);

        loadedBytes += value.byteLength;

        const progress = file.size > 0 ? loadedBytes / file.size : 1;
        const measure = estimation.update(loadedBytes, file.size);

        const msg: WorkerPostData = {
            type: WorkerResult.Progress,
            data: {
                progress: progress,
                estimatedRemainingTime: measure.estimate / 1000,
            },
        };

        self.postMessage(msg);
    }

    const hash = hasher.digest();
    console.log(`${TAG} Hash computed: ${hash}`);

    const msg: WorkerPostData = { type: WorkerResult.Result, data: hash };
    self.postMessage(msg);

    estimation.reset();
};

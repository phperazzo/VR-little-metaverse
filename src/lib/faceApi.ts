import * as faceapi from "@vladmandic/face-api";

const MODEL_URL = "https://justadudewhohacks.github.io/face-api.js/models";

export async function loadModels() {
  await Promise.all([
    faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
    faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
    faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
    faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
  ]);
}

export async function detectFaces(video: HTMLVideoElement) {
  const detections = await faceapi.detectAllFaces(
    video,
    new faceapi.TinyFaceDetectorOptions()
  ).withFaceLandmarks();
  return detections;
}

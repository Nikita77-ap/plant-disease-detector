import React, { useState } from "react";
import * as tf from "@tensorflow/tfjs";

function ImageUpload() {
  const [image, setImage] = useState(null);
  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);

  const loadModel = async () => {
    const model = await tf.loadLayersModel("/model/model.json");
    return model;
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(URL.createObjectURL(file));
  };

  const predictImage = async () => {
    setLoading(true);
    const model = await loadModel();

    const img = document.getElementById("uploadedImage");
    let tensor = tf.browser.fromPixels(img)
      .resizeNearestNeighbor([224, 224])
      .toFloat()
      .expandDims();

    const predictions = await model.predict(tensor).data();
    const classes = ["Healthy", "Leaf Spot", "Rust", "Blight"];
    const maxIndex = predictions.indexOf(Math.max(...predictions));
    setPrediction(`${classes[maxIndex]} (${(predictions[maxIndex] * 100).toFixed(2)}% confidence)`);
    setLoading(false);
  };

  return (
    <div className="container">
      <h2>🌿 Plant Disease Detector</h2>
      <input type="file" onChange={handleImageChange} />
      <br />
      {image && <img id="uploadedImage" src={image} alt="upload" width="300" />}
      <br />
      <button onClick={predictImage} disabled={!image || loading}>
        {loading ? "Analyzing..." : "Detect Disease"}
      </button>
      <h3>{prediction}</h3>
    </div>
  );
}

export default ImageUpload;

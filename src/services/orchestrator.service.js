async function callAcquisition(){
  const headers = {
    "Content-Type": "application/json",
  };
  const response = await fetch(process.env.ACQUISITION_URL, {
    method: "POST",
    headers: headers,
    body: JSON.stringify({})
  });
  if (!response.ok) {
    throw new Error(`ACQUISITION_BAD_STATUS:${response.status}`);
  }
  const json = await response.json();
  return json;

}

async function callPrediction(features, dataId) {
  const headers = {
    "Content-Type": "application/json",
  };
  const body = {
    "features": features,
    "meta":{
      "dataId": dataId,
      "source": "orchestrator"
    }
  };

  const response = await fetch(process.env.PREDICTION_URL, {
    method: "POST",
    headers: headers,
    body: JSON.stringify(body)
  });
  if (!response.ok) {
    throw new Error(`PREDICTION_BAD_STATUS:${response.status}`);
  }
  const json = await response.json();
  return json;

}

async function runExecution() {
  const sample = await callAcquisition();
  const result = await callPrediction(sample.features, sample.dataId);

  return { dataId: sample.dataId, predictionId: result.predictionId, prediction: result.prediction, timestamp: result.timestamp};
  
}
module.exports = { callAcquisition, callPrediction, runExecution};
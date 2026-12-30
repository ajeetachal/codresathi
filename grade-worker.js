let interpreter;
self.onmessage = async ({data}) => {
  try {
    self.postMessage({type:"loading"});
    if(!interpreter){
      importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js");
      interpreter = await loadPyodide({indexURL:"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"});
      const response = await fetch("grading.py");
      if(!response.ok) throw Error("Unable to load evaluator");
      await interpreter.runPythonAsync(await response.text());
    }
    self.postMessage({type:"running"});
    interpreter.globals.set("payload_json", JSON.stringify(data));
    const result = await interpreter.runPythonAsync("grade_json(payload_json)");
    self.postMessage({type:"done",results:JSON.parse(result)});
  } catch(e) {self.postMessage({type:"error",message:String(e)});}
};

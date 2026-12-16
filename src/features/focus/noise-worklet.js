/* Continuous stereo noise; new samples on every audio block. */
const makeNoise = function noiseProcessorFactory(Base){
  return class SamxContinuousNoise extends Base {
    constructor(options={}){super();this.brown=options.processorOptions?.color==='brown';this.states=[(Math.random()*4294967296)>>>0||1,(Math.random()*4294967296)>>>0||2];this.previous=[0,0];this.active=true;this.port.onmessage=e=>{if(e.data==='stop')this.active=false}}
    process(_inputs,outputs){if(!this.active)return false;for(let ch=0;ch<outputs[0].length;ch++){let x=this.states[ch]||1,last=this.previous[ch]||0;const data=outputs[0][ch];for(let i=0;i<data.length;i++){x^=x<<13;x^=x>>>17;x^=x<<5;const white=(x>>>0)/2147483648-1;if(this.brown){last=(last+white*.035)*.993;data[i]=Math.max(-1,Math.min(1,last*2.2))}else data[i]=white}this.states[ch]=x>>>0;this.previous[ch]=last}return true}
  };
};
registerProcessor('samx-continuous-noise',makeNoise(AudioWorkletProcessor));

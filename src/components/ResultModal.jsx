import {forwardRef ,useImperativeHandle,useRef} from 'react'
import { createPortal } from 'react-dom';


const ResultModal = forwardRef (function ResultModal({ targetTime , remainingTime , onReset}, ref) {

const dailog = useRef();  

const userLost = remainingTime <= 0;
const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
const score = Math.round((1-remainingTime / (targetTime * 1000)) * 100);

useImperativeHandle(ref,()=>{
    return{
        open(){
dailog.current.showModal();
        }
    }
});


  return createPortal(
  <dialog ref={dailog} className="result-modal">
       {userLost && <h2> you lost </h2> }
       {!userLost && <h2> Your Score : {score} </h2>}
    <p>
      {" "}
      The taget time was <strong> {targetTime} seconds. </strong>
    </p>
    <p>
      {" "}
      You stopped the timer with <strong> {formattedRemainingTime} X seconds left.</strong>
    </p>
    <form method="dailog" onSubmit={onReset}>
      <button> close </button>
    </form>
  </dialog>,
  document.getElementById('modal')
  );
})


export default ResultModal;
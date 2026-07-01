import { useEffect, useId, useState } from "react";
import axios from "axios";
import Card from "./commponent/Card";
import Buttons from "./commponent/Buttons";
const App = () => {
  const [userkadata, setUserData] = useState([]);
  const [useIndx, setIdx] = useState(1);
  const [disp, setdisp] = useState(false);
  // async await
  const getdata = async () => {
    // console.log("data agya");
    const response = await axios.get(
      // btick
      `https://picsum.photos/v2/list?page=${useIndx}&limit=20`,
    );
    //  console.log(response)
    //  console.log(response.data)
    setUserData(response.data);
    setdisp(true);
  };
  useEffect(
    function () {
      getdata();
    },
    [useIndx],
  );
  let PrintUserData = (
    <h3 className="fixed top-1/2 left-1/2 -translate-1/2 font-bold text-2xl text-gray-200">
      Loading...
    </h3>
  );
  if (userkadata.length > 0) {
    PrintUserData = userkadata.map(function (ele, idx) {
      // return imges ka div
      return (
        // commponent ----> card.jsx
        <Card ele={ele} />
      );
    });
  }
    
  return (
    // parent div
    <div className="bg-blue-400 min-h-screen p-5 overflow-auto">
      <div className=" flex flex-wrap gap-3 ml-5 mt-5 ">{PrintUserData}</div>
     <Buttons 
     disp={disp}
     useIndx={useIndx}
     setIdx={setIdx}
     setUserData={setUserData}
     setdisp={setdisp}
     />
    </div>
  );
};

export default App;

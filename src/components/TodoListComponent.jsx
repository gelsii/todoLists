import { useState } from "react";

export default function TodoListComponent() {
  let [dataList, setDataList] = useState(["nigel"]);
  let [inputValue, setInputValue] = useState("");
  let [isShowError, setIsShowError] = useState(false);

  const handleAddList = () => {
    if (inputValue !== "") {
      setDataList([...dataList, inputValue]);
      setIsShowError(false);
    } else {
      setIsShowError(true);
    }
  };

  const handleRemoveData = (indexOfData) => {
    const removing = dataList.filter((value, index) => index !== indexOfData);
    setDataList(removing);
  };

  return (
    <div className="flex flex-col justify-center items-start w-100 h-100 bg-red-900  rounded-2xl px-10 pb-6 shadow-2xl max-[480px]:w-full max-[]:">
      <h1 className="text-5xl mt-5 text-white font-bold m-auto">Todo List</h1>
      <p className="text-2xl text-white font-semibold m-auto">Gelsi</p>

      <div className="flex justify-center items-center mt-5 gap-2 w-full">
        <input
          type="text"
          placeholder="ex.Gelsi"
          className="w-45 h-8 bg-amber-50 px-2 rounded-md max-[480px]:w-full"
          onChange={(e) => setInputValue(e.target.value)}
          maxLength="15"
        />
        <button
          className="w-30 h-8 bg-green-600 rounded-md text-xl font-bold text-white cursor-pointer transition-all duration-500 hover:bg-green-700 max-[480px]:w-full"
          onClick={handleAddList}
        >
          add
        </button>
      </div>

      {isShowError ? (
        <p className="text-sm flex justify-start items-start text-red-500 mt-1">
          Please enter some text...
        </p>
      ) : (
        ""
      )}

      <div className="w-full h-full bg-amber-50 mt-5 rounded-2xl overflow-y-auto overflow-x-hidden">
        <ul className="flex flex-col justify-center items-center gap-2 px-2">
          {dataList.map((value, index) => {
            return (
              <div
                key={index}
                className="flex justify-between items-center w-full h-13 mb-2 px-4 mt-2 gap-5 border-2 rounded-2xl max-[480px]:px-3"
              >
                <li className="text-xl font-semibold overflow-auto">{value}</li>
                <button
                  className="w-20 h-8 bg-red-600 right-5 text-white font-bold rounded-md cursor-pointer transition-all duration-500 hover:bg-red-700 max-[480px]:text-sm max-[480px]:w-25"
                  onClick={() => handleRemoveData(index)}
                >
                  Remove
                </button>
              </div>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

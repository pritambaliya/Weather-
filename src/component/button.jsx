
export const Button = (props) => {
    return(
        <>
        <button className="border px-4 py-2 bg-blue-500 text-white rounded-r-md hover:bg-blue-600" onClick={props.onClick}>{props.value}</button>
        </>
)}
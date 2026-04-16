const Empty = ({ text }) => {

  return (

    <div className="text-center p-5">

      <h6>
        {text || "No Data Found"}
      </h6>

    </div>

  );

};

export default Empty;
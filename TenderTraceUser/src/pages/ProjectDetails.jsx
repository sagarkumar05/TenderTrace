import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

const ProjectDetails = () => {

  const { id } = useParams();

  const [searchParams] = useSearchParams();

  const type = searchParams.get("type");

  const [data,setData] = useState(null);
  const [loading,setLoading] = useState(true);
console.log("ID:", id);
console.log("TYPE:", type);


  const fetchDetails = async () => {
  try {

    setLoading(true);

    const res = await fetch(
      `http://localhost:5000/api/project-details/${id}`
    );

    const result = await res.json();

    if(result.success){
      setData(result);
    }

  } catch(err){
    console.log(err);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchDetails();
}, [id]);
  if(loading){
    return (
      <div className="h-screen flex justify-center items-center">
        Loading...
      </div>
    );
  }

  if(!data?.project) {
    return (
      <div className="h-screen flex justify-center items-center">
        No Data Found
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-10">

      <div className="bg-white rounded-3xl shadow-lg p-10">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-bold">

            {type === "tender"
              ? data.project.tenderName
              : data.project.billTitle}

          </h1>

          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-bold">
            {data.project.status}
          </span>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <h3 className="font-bold text-gray-500">
              ID
            </h3>

            <p>{data.project.id}</p>
          </div>

          <div>
            <h3 className="font-bold text-gray-500">
              Budget
            </h3>

            <p>₹ {data.project.budget}</p>
          </div>

          <div>
            <h3 className="font-bold text-gray-500">
              Location
            </h3>

            <p>{data.location}</p>
          </div>

          <div>
            <h3 className="font-bold text-gray-500">
              Status
            </h3>

            <p>{data.project.status}</p>
          </div>

          {type === "tender" && (
            <>
              <div>
                <h3 className="font-bold text-gray-500">
                  Company
                </h3>

                <p>{data.companyName}</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-500">
                  Construction Type
                </h3>

                <p>{data.constructionType}</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-500">
                  Time Period
                </h3>

                <p>{data.timePeriod} Months</p>
              </div>
            </>
          )}

          {type === "bill" && (
            <>
              <div>
                <h3 className="font-bold text-gray-500">
                  Department
                </h3>

                <p>{data.department}</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-500">
                  Ward Number
                </h3>

                <p>{data.wardNo}</p>
              </div>
            </>
          )}

        </div>

      </div>

    </div>
  );
};

export default ProjectDetails;
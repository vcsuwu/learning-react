const Card = ({title, description}: {title: string, description: string}) => {
  return (
    <div className="bg-linear-to-t to-white from-gray-500 shadow-xl shadow-gray-600 bg-white rounded-xl flex justify-center w-[80dvw] md:w-[40dvw] p-4 lg:w-[30dvw]">
      <div className="w-full">
        <h1 className="text-[2rem]">{title}</h1>
        <p>{description}</p>
      </div>
      <div className="bg-gray-700 basis-1/3 rounded-xl"></div>
    </div>
  )
}

export default Card

const Review = ({author, content}: { author: string, content: string}) => {
  return (
    <div className="bg-black grid text-white p-5 rounded-3xl">
      <div>
      <h1>Review</h1>
      <h2>By {author}</h2>
      </div>
      <p>Content: {content}</p>
    </div>
  )
}

export default Review

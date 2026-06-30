const Card = (props) => {
    console.log(props)
    return ( 
         <div>
          <a href={props.ele.url} target="_blank">
            <div className="lg:h-40 lg:w-45  h-80  w-90 bg-white rounded-xl overflow-hidden">
              <img
                className="h-full w-full object-cover"
                src={props.ele.download_url}
              />
            </div>
            <h3 className="text-center font-bold">{props.ele.author}</h3>
          </a>
        </div>
     );
}
 
export default Card;
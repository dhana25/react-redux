import { connect } from "react-redux"
import { fetchImglist } from "../Redux/Imgredux/Action"
import { useEffect } from "react"

const Imgcontainer = (prop) => {
    useEffect(() => {
            prop.fetchImg()
    },[])
    return prop.imglist.loading ?(
       
            <h3>Loading</h3>
      
    ): prop.imglist.error ?(
        <h3>{prop.imglist.error} </h3>
    ) : (
        <div>
            <h2>Image List</h2>
            {prop.imglist && prop.imglist.data && 
            prop.imglist.data.map(item => <div><h3>{item.title}</h3><img src={item.url}></img></div>)
            }
        </div>
    )
}

const mapstatetoProp = (state) => {
    return  {
        imglist : state.imglist
    }
}

const mapdispatchtoprop = (dispatch) => {
    return {
        fetchImg : () => dispatch(fetchImglist())
    }
}

export default connect(mapstatetoProp,mapdispatchtoprop) (Imgcontainer)
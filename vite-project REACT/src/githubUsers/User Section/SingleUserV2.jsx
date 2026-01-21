function SingleUserV2(props) {
    console.log("props are", props);
    return (
    <div>
        <div>
            <img src={props.avatar_url} alt="user avatar" style={{width: "150px", borderRadius: "50%"}}/>
        </div>
        <ul>
            <li>
                Name: <b>{props.login}</b>
            </li>
            <li>
                URL: <b>{props.url}</b>
            </li>
        </ul>
    </div>
    );
};

export default SingleUserV2;
                 

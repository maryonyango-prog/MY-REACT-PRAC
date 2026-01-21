
import SingleUser from "./singleUser";
import SingleUserV2 from "./SingleUserV2";
import users from "/home/onyango-mary/MARA/REACT/NodeJs/REACT/vite-project REACT/src/githubUsers/users .json"

function UserSection(){
    function toMapColor(item,index){
        return(
            <SingleUser
            key={index}
            login={item.login}
            url={item.html_url}
            avatar_url={item.avatar_url}
            />
        )
    }

         //console.log(users);
     
        return(
            <div>
                <div className="flex flex-wrap gap-4">{users.map(toMapColor)}</div>
            </div>
        )
}

export default UserSection;
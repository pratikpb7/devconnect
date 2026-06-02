
export default function UserCard({name,email,company}){
    return (
        <div className="p-2 bg-black text-white space-y-0.5 rounded-md shadow-md  ">
            <h1>{name}</h1>
            <p>{email}</p>
            <p>{company}</p>

        </div>
    )
}
interface ParamsName {
    params: Promise<{
        name: string;
    }>;
}
export default async function ContactusName({params}: ParamsName) {

    const { name } = await params;
    return (
        <div className="w-full h-screen flex justify-center items-center">
            <h1>This is {name}'s Contact Us page</h1>
            <img src="https://tse2.mm.bing.net/th/id/OIP.CY0fPRZKlcl8trCsCjOMPAHaD4?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
        </div>
    )
}
<img className="w-100" src="https://tse2.mm.bing.net/th/id/OIP.CY0fPRZKlcl8trCsCjOMPAHaD4?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
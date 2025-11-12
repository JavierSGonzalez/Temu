interface ParamsName {
    params: Promise<{
        name: string;
    }>;
}
export default async function BlogName({params}: ParamsName) {

    const { name } = await params;
    return (
        <div className="w-full h-screen flex justify-center items-center">
            <h1>This is {name}'s Blog</h1>
        </div>
    )
}
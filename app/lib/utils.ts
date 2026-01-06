export async function readFile(filePath: string):Promise<string>{
    try{
        const response = await fetch(filePath)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const textData = await response.text();
        return textData;
    }catch(err){
        console.log(err)
        return "file not found"
    }
}
export function reasonableDate(date:Date):string{
    return `${date.getFullYear()}/${date.getMonth()}/${date.getDate()}`
}
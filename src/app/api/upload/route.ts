import { NextRequest, NextResponse } from 'next/server'

export async function POST(request:NextRequest) {
    try{
        const formData = await request.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({message:'No File Provided'}, {status:400})
    }

    console.log('File recieved:', file.name);

    return NextResponse.json({message: 'File uploaded Successfully!'});
    } catch (error) {
        console.error('Upload Error:',error);
        return NextResponse.json({message: 'Something Went Wrong.'}, {status: 500});
    }
    
}
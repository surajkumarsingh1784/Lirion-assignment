let feedbackData = [];
 import {NextResponse} from 'next/server';
  export async function GET() {
    return NextResponse.json( feedback);
  }

  export async function POST(request) {
    const body = await request.json();
    const {message} = body;

    if(!message || message.trim() ===''){
        return NextResponse.json({error: 'Message is required'}, {status: 400});
    }
    const newFeedback = {
        id: Date.now(),
        message: message.trim(),
    };
    feedbackData.push(newFeedback);
    return
        NextResponse.json(newFeedback, {status: 201});
    }
    export async function PUT(request) {
        const body = await request.json();
        const {id} = body;
        const feedback= feedbacks.find((fb) => fb.id === id);
        if(!feedback){
            return NextResponse.json({error: 'Feedback not found'}, {status: 404});
        }
        feedback.reviewed = true;
        return NextResponse.json(feedback);
    }
import { NextRequest, NextResponse } from "next/server";
import { getEnvVariables } from "@/app/api/utils";

export async function POST(request: NextRequest, { params }: { params: Promise<{ graph: string }> }) {

    const repo = (await params).graph;
    const node_ids = (await request.json()).nodeIds.map((id: string) => Number(id));

    try {

        const { url, token } = getEnvVariables();

        if (node_ids.length === 0) {
            throw new Error("nodeIds is required");
        }

        const result = await fetch(`${url}/get_neighbors`, {
            method: 'POST',
            body: JSON.stringify({ node_ids, repo }),
            headers: {
                "Content-Type": 'application/json',
                "Authorization": token,
            },
            cache: 'no-store'
        })

        const json = await result.json()

        // Ensure all requested node IDs are in the response
        if (json.neighbors && json.neighbors.nodes) {
            const returnedIds = new Set(json.neighbors.nodes.map((n: any) => n.id))
            const missingIds = node_ids.filter(id => !returnedIds.has(id))
            
            if (missingIds.length > 0) {
                console.warn(`Missing nodes in get_neighbors response: ${missingIds.join(', ')}`)
                // Log but don't fail - frontend will handle gracefully
            }
        }

        return NextResponse.json({ result: json }, { status: 200 })
    } catch (err) {
        console.error(err)
        return NextResponse.json((err as Error).message, { status: 400 })
    }
}

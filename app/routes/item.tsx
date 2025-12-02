import type { Route } from "./+types/item"
import { supabase } from "../supabase-client";
import { Form, redirect, type ActionFunctionArgs } from "react-router";

export async function loader({ params }: Route.LoaderArgs) {
    const { id } = params

    if (!id) {
        return { error: "No Item found." };
    }

    const { data, error } = await supabase
        .from("items")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        return { error: error.message };
    }

    return { item: data };
}

export async function action({ request, params }: ActionFunctionArgs) {
    const formData = await request.formData();
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const intent = formData.get("intent")

    if (!title || !description) {
        return { error: "Title and Describtion are required " };
    }

    if (intent === "delete") {
        const { error } = await supabase.from("items").delete().eq("id", params.id);
        if (error) {
            return { error: error.message };
        }
        return redirect("/");
    } else if (intent === "update") {
        const { error } = await supabase.from("items").update({ title, description }).eq("id", params.id);
        if (error) {
            return { error: error.message };
        }
        return redirect("/");
    }
    return {};
}

export default function Item({ loaderData }: Route.ComponentProps) {
    const { item } = loaderData;
    return (
        <div>
            <h2>Edit Item</h2>
            <Form method="post">
                <div>
                    <label className="block text-gray-700">Title</label>
                    <input type="text" name="title" defaultValue={item.title} className="border border-gray-300 rounded px-3 py-2 w-full" required />
                </div>
                <div>
                    <label className="block text-gray-700">Description</label>
                    <textarea name="description" defaultValue={item.description} className="border border-gray-300 rounded px-3 py-2 w-full" required />
                </div>
                <button type="submit" value="update" name="intent" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500">Update Item</button>
                <button type="submit" value="delete" name="intent" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500">Delete Item</button>
            </Form>
        </div>
    )
}
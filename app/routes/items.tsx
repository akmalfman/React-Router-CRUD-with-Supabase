import { supabase } from "~/supabase-client"
import type { Route } from "./+types/items";

export async function loader() {
    const { data, error } = await supabase.from("items").select("*");
    if (error) {
        return { error: error.message };
    }

    return { items: data };
}

export default function Items({ loaderData }: Route.ComponentProps) {
    console.log(loaderData.items);
    return <div> Items Page </div>
}
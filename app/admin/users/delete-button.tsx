"use client"

import { Button } from "@/components/ui/button"
import { deleteUser } from "@/app/actions"
import { Trash2 } from "lucide-react"
import { useTransition } from "react"

export function DeleteUserButton({ id }: { id: string }) {
    const [isPending, startTransition] = useTransition()

    const handleDelete = () => {
        if (confirm("Tem certeza que deseja excluir este usuário?")) {
            startTransition(async () => {
                await deleteUser(id)
            })
        }
    }

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            disabled={isPending}
            className="text-red-500 hover:text-red-700 hover:bg-red-100"
        >
            <Trash2 className="w-4 h-4" />
        </Button>
    )
}

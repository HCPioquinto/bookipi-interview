import { Button } from '#/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '#/components/ui/dialog'
import type { Quiz } from '#/lib/types/quiz'

interface DeleteModalProps {
  showModal: boolean
  title: string
  description: string
  onConfirm: () => void
  onCancel: () => void
}

const DeleteModal = (props: DeleteModalProps) => {
  return (
    <Dialog open={props.showModal}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{props.title}</DialogTitle>
        </DialogHeader>

        <DialogDescription>{props.description}</DialogDescription>

        <DialogFooter>
          <Button onClick={() => props.onCancel()}>Cancel</Button>
          <Button className="bg-destructive" onClick={() => props.onConfirm()}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default DeleteModal

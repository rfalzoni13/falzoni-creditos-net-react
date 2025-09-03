import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';

interface DialogProps {
    open: boolean;
    onClose: () => void;
    data: {
        title: string;
        message: string;
    };
}

export default function CustomDialog({ open, onClose, data }: DialogProps) {
    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>{data.title}</DialogTitle>
            <DialogContent>{data.message}</DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Fechar</Button>
            </DialogActions>
        </Dialog>
    );
}
type Props = {
    isMine:boolean;
};

export function MessageStatus({
    isMine,
}:Props){

    if(!isMine) return null;

    return (
        <span className="text-[10px] text-muted-foreground">
            Sent
        </span>
    );
}
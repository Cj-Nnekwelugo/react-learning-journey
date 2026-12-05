import Button from "./Button";
function MakeAnnouce() {

    function announce() {
        alert("Annouce made!");
    }
    return(
        <div>
            <h1>Make Annouce</h1>
            <Button type="button" onClick={announce}>Make Annouce </Button>
        </div>

    )

}

export default MakeAnnouce;
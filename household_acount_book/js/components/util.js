export function toShow(node) {
    node.className = node.className.replace("v-none", "v-show");
}

export function toHidden(node) {
    node.className = node.className.replace("v-show", "v-none");
}

export function validatePrice(currentFunds, currentAmount) {
    // TODO: 금액이 현재 자신보다 이하인지?
    return currentFunds >= currentAmount;
}

export function validateRequired({category, description, price}) {
    return (
        category && description && price && price > 0
    );
}
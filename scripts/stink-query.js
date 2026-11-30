const StinkQ = function(a, b) {
    const StinkQObj = Object.create(StinkQ.fn);
    StinkQObj.Smel = document.querySelector(a);
    return StinkQObj
}
StinkQ.fn = {
    hasClass: function(selector) {
        return this.Smel.classList.contains(selector)
    }
}
function $ (query) {return document.querySelector(query);};
function $$ (querys) {return document.querySelectorAll(querys);};

Element.prototype.on = function (event , callback) {
    this.addEventListener(event , function () {callback();});
};
NodeList.prototype.on = function (event , callback) {
    NodeList.forEach(element => {element.on(event , callback);});
};

Element.prototype.formAnimateIn = function () {
    this.classList.remove('hidden')
    this.classList.remove('animate-form-out');
    this.classList.add('animate-form-in');
};

Element.prototype.formAnimateOut = function () {
    const elementContext = this
    this.classList.remove('animate-form-in');
    this.classList.add('animate-form-out');
    setTimeout(function () {
        elementContext.classList.add('hidden');
    } , 500)
};


Element.prototype.init_frameForm = function (duration=300) {
    this._display = this.style.display;
    this._initial = true;
    this._duration = duration;
    this._inForm = false;

    const durationStyle = duration/1000;
    this.style.display = 'none'
    this.style.opacity = '0';
    this.style.transition = `all ${durationStyle}s ease`;
}
Element.prototype.frameAction = function (type) {
    const context = this;
    if (type == 'in') {
        this.style.display = this._display;
        this._inForm = true
        setTimeout(function () {
            context.style.opacity = 1;
        },50)
    }
    if (type == 'out') {
        this.style.opacity = 0;

        setTimeout(function () {
            context._inForm = false
            context.style.display = 'none';
        }, context._duration);
    };
}

const animationFunctions = [];
function ANIMATION_FUNCTION () {
    animationFunctions.forEach(animationFunction => {
        animationFunction();
    })
}

Element.prototype.animationGroup = function (trutyFunction = function () {} , falsyFunction = function () {}) { 
    this._reveal = false;
    const elementContext = this   
    function innerFunction (trutyFunction , falsyFunction) {
        return function () {
            const clientRect = elementContext.getBoundingClientRect();
            const relativeHeigth = clientRect.height;
            const distanceReveal = clientRect.top - 350;

            if (relativeHeigth + distanceReveal <= 0 || clientRect.top > 350) {
                this._reveal = false;
                return falsyFunction();
            };
            this._reveal = true
            trutyFunction();
        };
    };
    animationFunctions.push(innerFunction(trutyFunction , falsyFunction));
} 

const numeric = '0123456789';
function inputRupiah ( input ) {
    if (!numeric.includes(input.value[input.value.length-1])) return input.value.slice(0 , input.value.length -1);
    const trueValue = Number(input.value.replaceAll('.', '').replace(',00' , ''));
    return trueValue.toLocaleString('id-ID');
};

function toRupiah(input) {
    const trueValue = Number(input.replaceAll('.', '').replace(',00' , ''));
    return trueValue.toLocaleString('id-ID');
}
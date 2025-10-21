// in case if some previous library at <script> didn't finished with ;
;(function(global, $) {
    
    // 'new' an object of a Greetr
    let Greetr = function (firstName, lastName, language) {
        return new Greetr.init(firstName, lastName, language)
    }

    // hidden within the scope of the IIFE and never directly accessible
    const supportedLangs = ['en', 'es']

    let greetings = {
        en: 'Hello',
        es: 'Hola'
    }

    let formalGreetings = {
        en: 'Greetings',
        es: 'Saludos'
    }

    let logMessages = {
        en: 'Logged in',
        es: 'Incio session'
    }

    // object which will become a __proto__ for a newly created object
    // store logic and values here
    Greetr.prototype = {
        // 'this' refers to the calling object at execution time
        fullname: function (){
            console.log(this.firstName + ' ' + this.lastName );
            return this.firstName + ' ' + this.lastName;
        },
        validate: function () {
            // check that is a valid language
            // references the externally inaccessible 'supportedLangs' within the closure
            if (supportedLangs.indexOf(this.language) === -1) {
                throw "Invalid language"
            }
        },
        greeting: function() {
            return greetings[this.language] + ' ' + this.firstName + '!'
        },
        formalGreetings() {
            return formalGreetings[this.language] + ', ' + this.fullname()
        },
        // chainable
        greet: function(formal) {
            let msg;
            if (formal) {
                msg = this.formalGreetings()
            } else {
                msg = this.greeting()
            }
            // Internet explorer doesn't have console variable until it's open
            if (console) {
                console.log(msg);
            }
            console.log(this);
            return this;
        },
        // chainable
        log: function() {
            if (console) {
                console.log(logMessages[this.language] + ': ' + this.fullname());
            }
            return this;
        },
        // chainable
        setLang: function(lang) {
            this.language = lang
            this.validate()

            return this;
        },
        HTMLGreeting: function(selector, formal) {
            if (!$) {
                throw 'Jquery not loaded'
            }

            if (!selector) {
                throw 'Missing Jquery selector'
            }

            let msg;
            if (formal) {
                msg = this.formalGreetings()
            } else {
                msg = this.greeting()
            }

            // inject the message in the chosen place in the DOM
            $(selector).html(msg);
            return this;
        }
    }

    // the actual object is created here, allowing us to 'new' an object without calling 'new'
    Greetr.init = function(firstName, lastName, language) { 
        let self = this
        console.log('this ', this);
        self.firstName = firstName || ''
        self.lastName = lastName || ''
        self.language = language || 'en'
    }

    // after every G$() call new object created and default logic set to the prototype. 
    Greetr.init.prototype = Greetr.prototype
    global.Greetr = global.G$ = Greetr
    
}(window, jQuery));
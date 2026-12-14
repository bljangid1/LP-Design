
$(document).ready(function () {

    // Custom validation: Full Name
    $.validator.addMethod("validName", function (value, element) {
        return this.optional(element) ||
            /^[\p{L}\p{M}]+(?:[ '\u2019.-][\p{L}\p{M}]+)*$/u.test(value.trim());
    }, "Please enter a valid name.");

    // Custom validation: Company Name
    $.validator.addMethod("validCompany", function (value, element) {
        return this.optional(element) ||
            /^[\p{L}\p{M}0-9][\p{L}\p{M}0-9 &.,'’()\-]*$/u.test(value.trim());
    }, "Please enter a valid company name.");

    // Custom validation: Job Title
    $.validator.addMethod("validJobTitle", function (value, element) {
        return this.optional(element) ||
            /^[\p{L}\p{M}0-9][\p{L}\p{M}0-9 &.,'’()\/\-]*$/u.test(value.trim());
    }, "Please enter a valid job title.");

    // Custom validation: Email
    $.validator.addMethod("validEmail", function (value, element) {
        return this.optional(element) ||
            /^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,5}$/.test(value.trim());
    }, "Please enter a valid business email address.");

    // Prevent whitespace-only values
    $.validator.addMethod("noWhitespace", function (value, element) {
        return this.optional(element) || value.trim().length > 0;
    }, "This field cannot be empty.");

    // jQuery Form Validation
    $("#ebookForm").validate({

        rules: {

            fullName: {
                required: true,
                noWhitespace: true,
                minlength: 3,
                maxlength: 100,
                validName: true
            },

            email: {
                required: true,
                noWhitespace: true,
                maxlength: 254,
                validEmail: true
            },

            company: {
                required: true,
                noWhitespace: true,
                minlength: 2,
                maxlength: 100,
                validCompany: true
            },

            jobTitle: {
                required: true,
                noWhitespace: true,
                minlength: 2,
                maxlength: 100,
                validJobTitle: true
            },

            companySize: {
                required: true
            },

            industry: {
                required: true
            },

            // consent: {
            //     required: true
            // }
        },

        messages: {

            fullName: {
                required: "Please enter your full name.",
                noWhitespace: "Please enter your full name.",
                minlength: "Name must contain at least 3 characters.",
                maxlength: "Name cannot exceed 100 characters.",
                validName: "Please enter a valid name."
            },

            email: {
                required: "Please enter your business email.",
                noWhitespace: "Please enter your business email.",
                maxlength: "Email cannot exceed 254 characters.",
                validEmail: "Please enter a valid email address."
            },

            company: {
                required: "Please enter your company name.",
                noWhitespace: "Please enter your company name.",
                minlength: "Company name must contain at least 2 characters.",
                maxlength: "Company name cannot exceed 100 characters.",
                validCompany: "Please enter a valid company name."
            },

            jobTitle: {
                required: "Please enter your job title.",
                noWhitespace: "Please enter your job title.",
                minlength: "Job title must contain at least 2 characters.",
                maxlength: "Job title cannot exceed 100 characters.",
                validJobTitle: "Please enter a valid job title."
            },

            companySize: {
                required: "Please select your company size."
            },

            industry: {
                required: "Please select your industry."
            },

            // consent: {
            //     required: "Please accept the consent to continue."
            // }
        },

        // Error placement
        errorElement: "label",
        errorClass: "invalid-feedback",

        errorPlacement: function (error, element) {

            if (element.attr("name") === "consent") {
                error.addClass("d-block");
                error.insertAfter(element.closest(".form-check"));
            } else {
                error.insertAfter(element);
            }
        },

        // Bootstrap validation classes
        highlight: function (element) {
            $(element).addClass("is-invalid");
            $(element).removeClass("is-valid");
        },

        unhighlight: function (element) {
            $(element).removeClass("is-invalid");
            $(element).addClass("is-valid");
        },

        // Execute only when all fields are valid
        submitHandler: function (form) {

            // Open PDF in a new tab
            window.open(
                "../assets/pdf/ve-zero-trust-security-for-governing-agencies-ebook-1459027OM-202410-en (2) (1).pdf",
                "_blank"
            );

            return false;
        }

    });

});

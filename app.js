
    // ============= LOGIN FUNCTIONALITY =============
        
        // Toggle password visibility
        function togglePasswordVisibility() {
            let passwordInput = document.getElementById('login-password');
            let toggleIcon = document.getElementById('password-toggle-icon');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                toggleIcon.classList.remove('fa-eye');
                toggleIcon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                toggleIcon.classList.remove('fa-eye-slash');
                toggleIcon.classList.add('fa-eye');
            }
        }

        // Toggle main signup password visibility
        function toggleMainSignupPasswordVisibility() {
            let passwordInput = document.getElementById('main-signup-password');
            let toggleIcon = document.getElementById('main-signup-password-toggle-icon');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                toggleIcon.classList.remove('fa-eye');
                toggleIcon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                toggleIcon.classList.remove('fa-eye-slash');
                toggleIcon.classList.add('fa-eye');
            }
        }

        // Toggle main signup confirm password visibility
        function toggleMainSignupConfirmPasswordVisibility() {
            let passwordInput = document.getElementById('main-signup-confirm-password');
            let toggleIcon = document.getElementById('main-signup-confirm-password-toggle-icon');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                toggleIcon.classList.remove('fa-eye');
                toggleIcon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                toggleIcon.classList.remove('fa-eye-slash');
                toggleIcon.classList.add('fa-eye');
            }
        }

        // Show login page and hide signup page
        function showLoginPage(event) {
            event.preventDefault();
            document.getElementById('signup-section').classList.add('hidden');
            document.getElementById('login-section').classList.remove('hidden');
        }

        // Show signup page and hide login page
        function showSignUpPage(event) {
            event.preventDefault();
            document.getElementById('login-section').classList.add('hidden');
            document.getElementById('signup-section').classList.remove('hidden');
        }

        // Check password strength
        function checkPasswordStrength() {
            let password = document.getElementById('main-signup-password').value;
            let strengthBar = document.getElementById('password-strength-bar');
            let strengthText = document.getElementById('password-strength-text');
            let container = document.getElementById('password-strength-container');
            
            if (password.length === 0) {
                container.classList.add('hidden');
                return;
            }
            
            container.classList.remove('hidden');
            
            let strength = 0;
            let strengthLevel = 'Weak';
            let strengthColor = 'bg-red-500';
            
            // Length check
            if (password.length >= 8) strength += 25;
            if (password.length >= 12) strength += 25;
            
            // Uppercase check
            if (/[A-Z]/.test(password)) strength += 15;
            
            // Lowercase check
            if (/[a-z]/.test(password)) strength += 15;
            
            // Numbers check
            if (/[0-9]/.test(password)) strength += 10;
            
            // Special characters check
            if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength += 10;
            
            // Determine strength level
            if (strength < 30) {
                strengthLevel = 'Weak';
                strengthColor = 'bg-red-500';
            } else if (strength < 60) {
                strengthLevel = 'Fair';
                strengthColor = 'bg-orange-500';
            } else if (strength < 85) {
                strengthLevel = 'Good';
                strengthColor = 'bg-yellow-500';
            } else {
                strengthLevel = 'Strong';
                strengthColor = 'bg-green-500';
            }
            
            // Update the UI
            strengthBar.className = 'h-full transition-all duration-300 ' + strengthColor;
            strengthBar.style.width = Math.min(strength, 100) + '%';
            strengthText.textContent = strengthLevel;
            strengthText.className = 'text-xs font-semibold ' + (strengthColor === 'bg-red-500' ? 'text-red-600' : strengthColor === 'bg-orange-500' ? 'text-orange-600' : strengthColor === 'bg-yellow-500' ? 'text-yellow-600' : 'text-green-600');
        }

        // Main signup page form handler
        function handleMainSignup(event) {
            event.preventDefault();
            
            let name = document.getElementById('main-signup-name').value;
            let email = document.getElementById('main-signup-email').value;
            let password = document.getElementById('main-signup-password').value;
            let confirmPassword = document.getElementById('main-signup-confirm-password').value;
            
            // Validation
            if (!name.trim()) {
                alert('Please enter your full name');
                return;
            }
            
            if (!email.trim()) {
                alert('Please enter your email address');
                return;
            }
            
            if (password.length < 6) {
                alert('Password must be at least 6 characters long');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            // Store user data
            localStorage.setItem('regisflow_signup_name', name);
            localStorage.setItem('regisflow_signup_email', email);
            localStorage.setItem('regisflow_signup_password', password);
            
            // Show success and redirect to login
            alert('Account created successfully! Please log in with your credentials.');
            
            // Clear signup form
            document.getElementById('main-signup-form').reset();
            
            // Hide password strength indicator
            document.getElementById('password-strength-container').classList.add('hidden');
            
            // Auto redirect to login page after 1 second
            setTimeout(function() {
                showLoginPage({ preventDefault: function() {} });
                // Pre-fill email in login form
                document.getElementById('login-email').value = email;
            }, 1000);
        }

        // Forgot password popup
        function showForgotPasswordPopup(event) {
            event.preventDefault();
            let popup = document.getElementById('forgot-password-popup');
            popup.classList.remove('hidden');
            popup.classList.add('flex');
        }

        function closeForgotPasswordPopup() {
            let popup = document.getElementById('forgot-password-popup');
            popup.classList.add('hidden');
            popup.classList.remove('flex');
        }

        // Sign up popup
        function showSignUpPopup(event) {
            event.preventDefault();
            let popup = document.getElementById('signup-popup');
            popup.classList.remove('hidden');
            popup.classList.add('flex');
        }

        function closeSignUpPopup() {
            let popup = document.getElementById('signup-popup');
            popup.classList.add('hidden');
            popup.classList.remove('flex');
        }

        // Login form handler
        function handleLogin(event) {
            event.preventDefault();
            
            let email = document.getElementById('login-email').value;
            let password = document.getElementById('login-password').value;
            let rememberMe = document.getElementById('remember-me').checked;
            
            // Get stored signup credentials
            let storedEmail = localStorage.getItem('regisflow_signup_email');
            let storedPassword = localStorage.getItem('regisflow_signup_password');
            let storedName = localStorage.getItem('regisflow_signup_name');
            
            // Check if user has signed up first
            if (!storedEmail || !storedPassword) {
                alert('No account found! Please sign up first.');
                return;
            }
            
            // Verify email matches
            if (email !== storedEmail) {
                alert('Email does not match your registered account.');
                return;
            }
            
            // Verify password matches
            if (password !== storedPassword) {
                alert('Password is incorrect.');
                return;
            }
            
            // Credentials match! Login successful
            if (email && password) {
                // Store login info in localStorage if remember me is checked
                if (rememberMe) {
                    localStorage.setItem('regisflow_email', email);
                    localStorage.setItem('regisflow_remember', 'true');
                }
                
                // Show success popup with user name
                document.getElementById('login-success-email').textContent = 'Welcome, ' + storedName + '!';
                showLoginSuccessPopup();
                
                // Auto redirect after 3 seconds
                setTimeout(function() {
                    closeLoginSuccessPopup();
                    // Hide login section and show app
                    document.getElementById('login-section').classList.add('hidden');
                    document.getElementById('app-section').classList.remove('hidden');
                    
                    // Show dashboard
                    showSection('dashboard');
                    
                    // Log successful login
                    console.log('Login successful for:', email);
                }, 3000);
            }
        }

        // Forgot password form handler
        function setupForgotPasswordForm() {
            let form = document.getElementById('forgot-password-form');
            if (form) {
                form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    let email = document.getElementById('reset-email').value;
                    alert('Password reset email sent to: ' + email);
                    closeForgotPasswordPopup();
                    document.getElementById('forgot-password-form').reset();
                });
            }
        }

        // Sign up form handler
        function setupSignUpForm() {
            let form = document.getElementById('signup-form');
            if (form) {
                form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    let name = document.getElementById('signup-name').value;
                    let email = document.getElementById('signup-email').value;
                    let password = document.getElementById('signup-password').value;
                    let confirmPassword = document.getElementById('signup-confirm-password').value;
                    
                    if (password !== confirmPassword) {
                        alert('Passwords do not match!');
                        return;
                    }
                    
                    // Account created successfully
                    alert('Account created successfully! Please log in with your credentials.');
                    closeSignUpPopup();
                    document.getElementById('signup-form').reset();
                    
                    // Auto-fill login email
                    document.getElementById('login-email').value = email;
                    document.getElementById('login-email').focus();
                });
            }
        }

        // Setup login form
        function setupLoginForm() {
            let form = document.getElementById('login-form');
            if (form) {
                form.addEventListener('submit', handleLogin);
            }
        }

        // Check if user was remembered
        function checkRememberedUser() {
            if (localStorage.getItem('regisflow_remember') === 'true') {
                let email = localStorage.getItem('regisflow_email');
                if (email) {
                    document.getElementById('login-email').value = email;
                    document.getElementById('remember-me').checked = true;
                }
            }
        }

        // Logout function
        function logout() {
            document.getElementById('login-section').classList.remove('hidden');
            document.getElementById('app-section').classList.add('hidden');
            document.getElementById('login-form').reset();
            document.getElementById('login-password').type = 'password';
            document.getElementById('password-toggle-icon').classList.remove('fa-eye-slash');
            document.getElementById('password-toggle-icon').classList.add('fa-eye');
        }

        // Logout confirmation popup
        function showLogoutConfirmation() {
            let popup = document.getElementById('logout-popup');
            popup.classList.remove('hidden');
            popup.classList.add('flex');
        }

        function closeLogoutConfirmation() {
            let popup = document.getElementById('logout-popup');
            popup.classList.add('hidden');
            popup.classList.remove('flex');
        }

        // Perform logout with animation
        function performLogout() {
            closeLogoutConfirmation();
            
            // Clear localStorage
            localStorage.removeItem('regisflow_email');
            localStorage.removeItem('regisflow_remember');
            
            // Add fade out effect
            document.getElementById('app-section').style.opacity = '0';
            document.getElementById('app-section').style.transition = 'opacity 0.3s ease-out';
            
            // Redirect after animation
            setTimeout(function() {
                logout();
                document.getElementById('app-section').style.opacity = '1';
                
                // Show success message
                alert('You have been logged out successfully. You will now be redirected to the login page.');
            }, 300);
        }

        // Login success popup functions
        function showLoginSuccessPopup() {
            let popup = document.getElementById('login-success-popup');
            popup.classList.remove('hidden');
            popup.classList.add('flex');
        }

        function closeLoginSuccessPopup() {
            let popup = document.getElementById('login-success-popup');
            popup.classList.add('hidden');
            popup.classList.remove('flex');
        }

        // Company info success popup functions
        function showCompanyInfoSuccessPopup() {
            let popup = document.getElementById('company-info-success-popup');
            popup.classList.remove('hidden');
            popup.classList.add('flex');
        }

        function closeCompanyInfoSuccessPopup() {
            let popup = document.getElementById('company-info-success-popup');
            popup.classList.add('hidden');
            popup.classList.remove('flex');
        }

        // Handle company form submission
        function handleCompanyFormSubmit(event) {
            event.preventDefault();
            
            // Show success popup
            showCompanyInfoSuccessPopup();
        }

        // Proceed from company info to address section
        function proceedFromCompanyInfo() {
            closeCompanyInfoSuccessPopup();
            
            // Clear all input fields in company form
            document.getElementById('company-form').reset();
            
            // Clear logo preview
            document.getElementById('logo-image-preview').src = '';
            document.getElementById('logo-image-preview').classList.add('hidden');
            document.getElementById('default-logo-icon').classList.remove('hidden');
            
            // Navigate to next section
            showSection('address');
        }

        // Address info success popup functions
        function showAddressSuccessPopup() {
            let popup = document.getElementById('address-success-popup');
            popup.classList.remove('hidden');
            popup.classList.add('flex');
        }

        function closeAddressSuccessPopup() {
            let popup = document.getElementById('address-success-popup');
            popup.classList.add('hidden');
            popup.classList.remove('flex');
        }

        // Handle address form submission
        function handleAddressFormSubmit(event) {
            event.preventDefault();
            
            // Show success popup
            showAddressSuccessPopup();
        }

        // Proceed from address info to social media section
        function proceedFromAddressInfo() {
            closeAddressSuccessPopup();
            
            // Clear all input fields in address form
            document.getElementById('address-form').reset();
            
            // Navigate to next section
            showSection('social');
        }

        // Social media success popup functions
        function showSocialSuccessPopup() {
            let popup = document.getElementById('social-success-popup');
            popup.classList.remove('hidden');
            popup.classList.add('flex');
        }

        function closeSocialSuccessPopup() {
            let popup = document.getElementById('social-success-popup');
            popup.classList.add('hidden');
            popup.classList.remove('flex');
        }

        // Handle social media form submission
        function handleSocialFormSubmit(event) {
            event.preventDefault();
            
            // Show success popup
            showSocialSuccessPopup();
        }

        // Proceed from social media info to settings section
        function proceedFromSocialInfo() {
            closeSocialSuccessPopup();
            
            // Clear all input fields in social form
            document.getElementById('social-form').reset();
            
            // Navigate to next section
            showSection('settings');
        }

        // Settings error popup functions
        function showSettingsErrorPopup(errors) {
            let popup = document.getElementById('settings-error-popup');
            let errorList = document.getElementById('error-items');
            
            // Clear previous errors
            errorList.innerHTML = '';
            
            // Add all errors to the list
            errors.forEach(error => {
                let li = document.createElement('li');
                li.className = 'flex items-start gap-2 text-sm text-red-700';
                li.innerHTML = '<i class="fas fa-times-circle mt-0.5 text-red-500"></i><span>' + error + '</span>';
                errorList.appendChild(li);
            });
            
            popup.classList.remove('hidden');
            popup.classList.add('flex');
        }

        function closeSettingsErrorPopup() {
            let popup = document.getElementById('settings-error-popup');
            popup.classList.add('hidden');
            popup.classList.remove('flex');
        }

        // Settings success popup functions
        function showSettingsSuccessPopup() {
            let popup = document.getElementById('settings-success-popup');
            popup.classList.remove('hidden');
            popup.classList.add('flex');
        }

        function closeSettingsSuccessPopup() {
            let popup = document.getElementById('settings-success-popup');
            popup.classList.add('hidden');
            popup.classList.remove('flex');
        }

        // Handle settings form submission
        function handleSettingsFormSubmit(event) {
            event.preventDefault();
            
            // Validate all fields before submission
            let fullName = document.getElementById('full-name').value.trim();
            let email = document.getElementById('settings-email').value.trim();
            let gender = document.getElementById('gender-select').value;
            let mobileNumber = document.getElementById('mobile-number').value.trim();
            let selectedCountry = document.getElementById('country-select').value;
            
            let errors = [];
            
            // Full Name validation
            if (!fullName) {
                errors.push('Full Name is required');
            }
            
            // Email validation
            if (!email) {
                errors.push('Email is required');
            } else if (!validateEmail(email)) {
                errors.push('Email format is invalid');
            }
            
            // Gender validation
            if (!gender) {
                errors.push('Gender is required');
            }
            
            // Mobile Number and Country validation
            if (!mobileNumber && !selectedCountry) {
                errors.push('Please select a country and enter a phone number');
            } else if (mobileNumber && !selectedCountry) {
                errors.push('Please select a country');
            } else if (!mobileNumber && selectedCountry) {
                errors.push('Please enter a phone number');
            } else if (mobileNumber && selectedCountry) {
                // Validate phone format and digits
                if (!validatePhoneFormat(mobileNumber)) {
                    errors.push('Phone number contains invalid characters');
                } else if (!validatePhone(mobileNumber)) {
                    let requiredDigits = countryPhoneFormats[selectedCountry].digits;
                    let countryName = countryPhoneFormats[selectedCountry].name;
                    let phoneDigits = mobileNumber.replace(/\D/g, '');
                    if (phoneDigits.length < requiredDigits) {
                        errors.push(`Phone number must have exactly ${requiredDigits} digits for ${countryName}`);
                    } else {
                        errors.push(`Phone number must have exactly ${requiredDigits} digits for ${countryName}`);
                    }
                }
            }
            
            // If there are errors, show error popup
            if (errors.length > 0) {
                showSettingsErrorPopup(errors);
                return;
            }
            
            // All validations passed, show success popup
            showSettingsSuccessPopup();
        }

        // Proceed from settings to dashboard
        function proceedFromSettingsInfo() {
            closeSettingsSuccessPopup();
            
            // Clear all input fields in settings form
            document.getElementById('settings-form').reset();
            clearProfileFields();
            
            // Navigate back to dashboard
            showSection('dashboard');
        }

        // ============= MAIN APPLICATION FUNCTIONALITY =============
        // Registration popup functions
        function showRegistrationPopup() {
            let popup = document.getElementById('registration-popup');
            popup.classList.remove('hidden');
            popup.classList.add('flex');
        }

        function closeRegistrationPopup() {
            let popup = document.getElementById('registration-popup');
            popup.classList.add('hidden');
            popup.classList.remove('flex');
        }

        function startRegistration() {
            closeRegistrationPopup();
            showSection('company');
        }

        // Message sent popup functions
        function showMessageSentPopup() {
            let popup = document.getElementById('message-sent-popup');
            popup.classList.remove('hidden');
            popup.classList.add('flex');
        }

        function closeMessageSentPopup() {
            let popup = document.getElementById('message-sent-popup');
            popup.classList.add('hidden');
            popup.classList.remove('flex');
        }

        // Registration success popup functions
        function showRegistrationSuccessPopup(nextSection) {
            let popup = document.getElementById('registration-success-popup');
            popup.classList.remove('hidden');
            popup.classList.add('flex');
            
            // Auto navigate after 2 seconds
            setTimeout(function() {
                closeRegistrationSuccessPopup();
                showSection(nextSection);
            }, 2000);
        }

        function closeRegistrationSuccessPopup() {
            let popup = document.getElementById('registration-success-popup');
            popup.classList.add('hidden');
            popup.classList.remove('flex');
        }

        function showSection(sectionId) {
            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(sectionId).classList.add('active');

            // Update active nav button
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('bg-slate-800', 'text-white');
            });
            let activeBtn = document.getElementById(`nav-${sectionId}`);
            if (activeBtn) {
                activeBtn.classList.add('bg-slate-800', 'text-white');
            }
        }

        function handleFormNavigation(event, nextSection) {
            event.preventDefault();
            showSection(nextSection);
        }

        // Logo upload preview
        let logoInput = document.getElementById('logo-input');
        let logoPreview = document.getElementById('logo-image-preview');
        let defaultLogoIcon = document.getElementById('default-logo-icon');

        logoInput.addEventListener('change', function() {
            let file = this.files[0];
            if (file) {
                let reader = new FileReader();
                reader.onload = function(e) {
                    logoPreview.src = e.target.result;
                    logoPreview.classList.remove('hidden');
                    defaultLogoIcon.classList.add('hidden');
                }
                reader.readAsDataURL(file);
            } else {
                logoPreview.src = '';
                logoPreview.classList.add('hidden');
                defaultLogoIcon.classList.remove('hidden');
            }
        });

        // Clear profile fields function
        function clearProfileFields() {
            document.getElementById('full-name').value = '';
            document.getElementById('settings-email').value = '';
            document.getElementById('mobile-number').value = '';
            document.getElementById('country-select').value = '';
            document.querySelectorAll('.country-link').forEach(link => {
                link.classList.remove('bg-amber-100', 'border-amber-500', 'text-amber-700', 'font-semibold');
            });
            updateEmailValidation();
            updateCountryCodeDisplay();
            updatePhoneValidation();
        }

        // Country phone validation
        let countryPhoneFormats = {
            'usa': { digits: 10, name: 'USA', code: '+1', flag: '\uD83C\uDDFA\uD83C\uDDF8' },
            'uk': { digits: 11, name: 'United Kingdom', code: '+44', flag: '\uD83C\uDDEC\uD83C\uDDE7' },
            'india': { digits: 10, name: 'India', code: '+91', flag: '\uD83C\uDDEE\uD83C\uDDF3' },
            'canada': { digits: 10, name: 'Canada', code: '+1', flag: '\uD83C\uDDE8\uD83C\uDDE6' },
            'australia': { digits: 9, name: 'Australia', code: '+61', flag: '\uD83C\uDDE6\uD83C\uDDFA' },
            'germany': { digits: 11, name: 'Germany', code: '+49', flag: '\uD83C\uDDE9\uD83C\uDDEA' },
            'france': { digits: 9, name: 'France', code: '+33', flag: '\uD83C\uDDEB\uD83C\uDDF7' },
            'japan': { digits: 10, name: 'Japan', code: '+81', flag: '\uD83C\uDDEF\uD83C\uDDF5' }
        };

        function getSelectedCountry() {
            let countrySelect = document.getElementById('country-select');
            return countrySelect.value;
        }

        // Country link selection handler
        function selectCountry(event, country) {
            event.preventDefault();
            document.getElementById('country-select').value = country;
            
            // Update active state on links
            document.querySelectorAll('.country-link').forEach(link => {
                link.classList.remove('bg-amber-100', 'border-amber-500', 'text-amber-700', 'font-semibold');
            });
            event.target.classList.add('bg-amber-100', 'border-amber-500', 'text-amber-700', 'font-semibold');
            
            updateCountryCodeDisplay();
            updatePhoneValidation();
        }

        // Phone number validation - check format and digits
        function validatePhoneFormat(phone) {
            // Only allow digits, spaces, dashes, parentheses, and + sign
            let validPhoneRegex = /^[\d\s\-()\+]*$/;
            return validPhoneRegex.test(phone);
        }

        function validatePhone(phone) {
            let selectedCountry = getSelectedCountry();
            if (!selectedCountry || !countryPhoneFormats[selectedCountry]) {
                return false;
            }
            let phoneDigits = phone.replace(/\D/g, '');
            return phoneDigits.length === countryPhoneFormats[selectedCountry].digits;
        }

        function updatePhoneValidation() {
            let phoneInput = document.getElementById('mobile-number');
            let phoneFormatError = document.getElementById('phone-format-error');
            let phoneTooShort = document.getElementById('phone-too-short');
            let phoneTooLong = document.getElementById('phone-too-long');
            let phoneFormatMsg = document.getElementById('phone-format-msg');
            let selectedCountry = getSelectedCountry();

            // Hide all errors initially
            phoneFormatError.classList.add('hidden');
            phoneTooShort.classList.add('hidden');
            phoneTooLong.classList.add('hidden');
            phoneFormatMsg.classList.add('hidden');

            if (phoneInput.value.trim()) {
                // Check if country is selected
                if (!selectedCountry) {
                    phoneFormatError.textContent = 'Please select a country first';
                    phoneFormatError.classList.remove('hidden');
                    updateVerificationStatus();
                    return;
                }

                // Check if format is valid (only numbers and phone formatting)
                if (!validatePhoneFormat(phoneInput.value)) {
                    phoneFormatError.textContent = 'Phone number contains invalid characters. Use only digits, spaces, dashes, parentheses, and + sign';
                    phoneFormatError.classList.remove('hidden');
                } else {
                    let phoneDigits = phoneInput.value.replace(/\D/g, '');
                    let requiredDigits = countryPhoneFormats[selectedCountry].digits;
                    let countryName = countryPhoneFormats[selectedCountry].name;

                    if (phoneDigits.length !== requiredDigits) {
                        if (phoneDigits.length < requiredDigits) {
                            phoneTooShort.textContent = `Phone number must have exactly ${requiredDigits} digits for ${countryName}`;
                            phoneTooShort.classList.remove('hidden');
                        } else {
                            phoneTooLong.textContent = `Phone number must have exactly ${requiredDigits} digits for ${countryName}`;
                            phoneTooLong.classList.remove('hidden');
                        }
                    }
                }
            }

            updateVerificationStatus();
        }

        // Email validation - check format
        function validateEmail(email) {
            let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        function updateEmailValidation() {
            let emailInput = document.getElementById('settings-email');
            let emailError = document.getElementById('email-error');

            if (emailInput.value.trim()) {
                if (validateEmail(emailInput.value)) {
                    emailError.classList.add('hidden');
                } else {
                    emailError.classList.remove('hidden');
                }
            } else {
                emailError.classList.add('hidden');
            }

            updateVerificationStatus();
            updateCountryCodeDisplay();
        }

        function updateCountryCodeDisplay() {
            let selectedCountry = getSelectedCountry();
            let codeDisplay = document.getElementById('country-code-display');
            
            if (selectedCountry && countryPhoneFormats[selectedCountry]) {
                let countryData = countryPhoneFormats[selectedCountry];
                codeDisplay.textContent = countryData.flag + ' ' + countryData.code;
            } else {
                codeDisplay.textContent = '';
            }
        }

        // Verification status check
        function updateVerificationStatus() {
            let emailInput = document.getElementById('settings-email');
            let mobileInput = document.getElementById('mobile-number');
            let emailStatus = document.getElementById('email-status');
            let mobileStatus = document.getElementById('mobile-status');

            // Check email - only verified if it has a valid format
            if (emailInput && emailInput.value.trim() && validateEmail(emailInput.value)) {
                emailStatus.textContent = 'Verified';
                emailStatus.className = 'font-medium text-[#16a34a]';
            } else {
                emailStatus.textContent = 'Not Verified';
                emailStatus.className = 'font-medium text-[#ef4444]';
            }

            // Check mobile - only verified if it has 10+ digits
            if (mobileInput && mobileInput.value.trim() && validatePhone(mobileInput.value)) {
                mobileStatus.textContent = 'Verified';
                mobileStatus.className = 'font-medium text-[#16a34a]';
            } else {
                mobileStatus.textContent = 'Not Verified';
                mobileStatus.className = 'font-medium text-[#ef4444]';
            }
        }

        // Message form submission handler
        function setupMessageForm() {
            let messageForm = document.getElementById('message-form');
            if (messageForm) {
                messageForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    let subject = document.getElementById('message-subject').value;
                    let message = document.getElementById('message-text').value;
                    
                    if (subject.trim() && message.trim()) {
                        // Clear form
                        messageForm.reset();
                        
                        // Show success popup
                        showMessageSentPopup();
                        
                        // Auto-close popup after 3 seconds
                        setTimeout(function() {
                            closeMessageSentPopup();
                        }, 3000);
                    }
                });
            }
        }

        // Add event listeners to input fields
        document.addEventListener('DOMContentLoaded', function() {
            let emailInput = document.getElementById('settings-email');
            let mobileInput = document.getElementById('mobile-number');

            if (emailInput) {
                emailInput.addEventListener('change', updateEmailValidation);
                emailInput.addEventListener('input', updateEmailValidation);
            }
            if (mobileInput) {
                mobileInput.addEventListener('change', updatePhoneValidation);
                mobileInput.addEventListener('input', updatePhoneValidation);
            }
            
            let countryLinks = document.querySelectorAll('.country-link');
            countryLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    selectCountry(e, this.getAttribute('href').substring(1));
                });
            });

            updateEmailValidation();
            updateCountryCodeDisplay();
            setupMessageForm();
            
            // Setup signup form (main page)
            let mainSignupForm = document.getElementById('main-signup-form');
            if (mainSignupForm) {
                mainSignupForm.addEventListener('submit', handleMainSignup);
            }
            
            // Setup login forms
            setupLoginForm();
            setupForgotPasswordForm();
            setupSignUpForm();
            checkRememberedUser();
        });

        // Initialize with login view
        // showSection('dashboard'); - Removed, will show after login
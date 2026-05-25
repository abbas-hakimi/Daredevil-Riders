// ===== DOCUMENT READY =====
$(document).ready(function () {
    console.log("DareDevilRiders Loaded");

    setupLoginForm();
    setupRegisterForm();
    setupSearchFunctionality();
    setupFilterFunctionality();
    setupBookingFunctionality();
    loadRememberedUsername();
    updateNavbarAuthState();
});



// ===== LOGIN =====
function setupLoginForm() {
    if (!$('#loginForm').length) return;

    $('#loginForm').on('submit', function (e) {
        e.preventDefault();

        clearFormErrors();

        const username = $('#username').val().trim();
        const password = $('#password').val().trim();
        const rememberMe = $('#rememberMe').is(':checked');

        let isValid = true;

        if (!username) {
            showError('usernameError', 'Username is required');
            isValid = false;
        }

        if (!password) {
            showError('passwordError', 'Password is required');
            isValid = false;
        }

        if (!isValid) return;

        const submitBtn = $(this).find('button[type="submit"]');
        const originalText = submitBtn.html();

        submitBtn.html('<i class="fas fa-spinner fa-spin me-2"></i>Logging in...')
            .prop('disabled', true);

        setTimeout(function () {
            const users = JSON.parse(localStorage.getItem('users')) || [];

            const matchedUser = users.find(user =>
                user.username === username &&
                user.password === password
            );

            if (!matchedUser) {
                showErrorAlert('Invalid username or password', 'alertMessage');
                submitBtn.html(originalText).prop('disabled', false);
                return;
            }

            const currentUser = {
                username: matchedUser.username,
                fullName: matchedUser.fullName,
                email: matchedUser.email,
                loginTime: new Date().toISOString()
            };

            localStorage.setItem('currentUser', JSON.stringify(currentUser));

            if (rememberMe) {
                localStorage.setItem('rememberedUsername', username);
            } else {
                localStorage.removeItem('rememberedUsername');
            }

            showSuccessAlert('Login successful! Redirecting...', 'alertMessage');

            setTimeout(function () {
                window.location.href = 'index.html';
            }, 1500);

        }, 800);
    });
}


// ===== REGISTER =====
function setupRegisterForm() {
    if (!$('#registerForm').length) return;

    $('#registerForm').on('submit', function (e) {
        e.preventDefault();

        clearFormErrors();

        const fullName = $('#fullName').val().trim();
        const regUsername = $('#regUsername').val().trim();
        const email = $('#email').val().trim();
        const regPassword = $('#regPassword').val().trim();
        const phone = $('#phone').val().trim();
        const dob = $('#dob').val();
        const gender = $('#gender').val();
        const address = $('#address').val().trim();

        let isValid = true;

        if (!fullName || fullName.length < 2) {
            showError('nameError', 'Full name must be at least 2 characters');
            isValid = false;
        }

        if (!regUsername || regUsername.length < 3) {
            showError('regUsernameError', 'Username must be at least 3 characters');
            isValid = false;
        }

        if (!isValidEmail(email)) {
            showError('emailError', 'Enter valid email');
            isValid = false;
        }

        if (regPassword.length < 6) {
            showError('regPasswordError', 'Password must be at least 6 characters');
            isValid = false;
        }

        if (!isValidPhone(phone)) {
            showError('phoneError', 'Enter valid 10 digit phone');
            isValid = false;
        }

        if (!dob) {
            showError('dobError', 'Date of birth required');
            isValid = false;
        }

        const age = calculateAge(new Date(dob));

        if (age < 18) {
            showError('dobError', 'Must be at least 18 years old');
            isValid = false;
        }

        if (!gender) {
            showError('genderError', 'Select gender');
            isValid = false;
        }

        if (!address || address.length < 5) {
            showError('addressError', 'Enter valid address');
            isValid = false;
        }

        if (!isValid) return;

        const submitBtn = $(this).find('button[type="submit"]');
        const originalText = submitBtn.html();

        submitBtn.html('<i class="fas fa-spinner fa-spin me-2"></i>Creating Account...')
            .prop('disabled', true);

        setTimeout(function () {
            const users = JSON.parse(localStorage.getItem('users')) || [];

            const existingUser = users.find(user =>
                user.username === regUsername ||
                user.email === email
            );

            if (existingUser) {
                showErrorAlert('Username or email already exists', 'regAlertMessage');
                submitBtn.html(originalText).prop('disabled', false);
                return;
            }

            const newUser = {
                fullName,
                username: regUsername,
                email,
                password: regPassword,
                phone,
                dateOfBirth: dob,
                gender,
                address,
                age,
                registrationDate: new Date().toISOString()
            };

            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));

            showSuccessAlert('Registration successful! Redirecting to login...', 'regAlertMessage');

            setTimeout(function () {
                window.location.href = 'login.html';
            }, 1500);

        }, 800);
    });
}


// ===== SEARCH =====
function setupSearchFunctionality() {
    if (!$('#searchTable').length) return;

    $('#searchTable').on('keyup', function () {
        const searchValue = $(this).val().toLowerCase();

        $('#toursTableBody tr').filter(function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(searchValue) > -1);
        });
    });
}


// ===== FILTER =====
function setupFilterFunctionality() {
    if (!$('#filterSearch').length) return;

    $('#filterSearch, #filterDifficulty, #filterPrice').on('keyup change', function () {
        filterTours();
    });
}

function filterTours() {
    const searchValue = $('#filterSearch').val().toLowerCase();
    const difficultyValue = $('#filterDifficulty').val();
    const priceValue = $('#filterPrice').val();

    let visibleCount = 0;

    $('.tour-card-wrapper').each(function () {
        const $card = $(this);

        const tourName = $card.find('.card-title').text().toLowerCase();
        const difficulty = $card.data('difficulty');
        const price = $card.data('price');

        const matchesSearch = tourName.includes(searchValue) || searchValue === '';
        const matchesDifficulty = !difficultyValue || difficulty === difficultyValue;
        const matchesPrice = !priceValue || price === priceValue;

        if (matchesSearch && matchesDifficulty && matchesPrice) {
            $card.fadeIn(200);
            visibleCount++;
        } else {
            $card.fadeOut(200);
        }
    });

    if (visibleCount === 0) {
        $('#noResults').removeClass('d-none');
    } else {
        $('#noResults').addClass('d-none');
    }
}


// ===== BOOKING =====
function setupBookingFunctionality() {
    $('.book-tour').on('click', function () {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));

        if (!currentUser) {
            showWarningAlert('Please login first to book a tour');

            setTimeout(function () {
                window.location.href = 'login.html';
            }, 1500);

            return;
        }

        const tourName = $(this).data('tour');
        const $tourCard = $(this).closest('.tour-card');
        const price = $tourCard.find('.badge.bg-warning, .badge.bg-success, .badge.bg-primary').first().text();
        const date = $tourCard.find('.badge.bg-info').first().text();

        const bookings = JSON.parse(localStorage.getItem('bookings')) || [];

        const alreadyBooked = bookings.find(booking =>
            booking.username === currentUser.username &&
            booking.tourName === tourName
        );

        if (alreadyBooked) {
            showWarningAlert('You already booked this tour');
            return;
        }

        const bookingData = {
            bookingId: 'BK' + Date.now(),
            username: currentUser.username,
            fullName: currentUser.fullName,
            email: currentUser.email,
            tourName,
            price,
            date,
            bookingDate: new Date().toISOString()
        };

        bookings.push(bookingData);
        localStorage.setItem('bookings', JSON.stringify(bookings));

        showSuccessAlert(`Tour booked successfully! Booking ID: ${bookingData.bookingId}`);
    });
}


// ===== LOGOUT / NAVBAR =====
function updateNavbarAuthState() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (!currentUser) return;

    const loginNav = $('a[href="login.html"]');

    if (loginNav.length) {
        loginNav.text('Logout');

        loginNav.off('click').on('click', function (e) {
            e.preventDefault();

            localStorage.removeItem('currentUser');

            showSuccessAlert('Logged out successfully');

            setTimeout(function () {
                window.location.href = 'index.html';
            }, 1000);
        });
    }
}


// ===== REMEMBER USERNAME =====
function loadRememberedUsername() {
    const rememberedUsername = localStorage.getItem('rememberedUsername');

    if (rememberedUsername && $('#username').length) {
        $('#username').val(rememberedUsername);
        $('#rememberMe').prop('checked', true);
    }
}


// ===== VALIDATION =====
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^\d{10}$/.test(phone.replace(/\D/g, ''));
}

function calculateAge(birthDate) {
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    return age;
}


// ===== ERRORS =====
function clearFormErrors() {
    $('small.text-danger').text('');
}

function showError(elementId, message) {
    $('#' + elementId).text(message);
}


// ===== ALERTS =====
function showSuccessAlert(message, containerId = null) {
    const alertElement = containerId
        ? $('#' + containerId)
        : $('<div class="alert alert-success"></div>');

    alertElement
        .html('<i class="fas fa-check-circle me-2"></i>' + message)
        .removeClass('d-none alert-danger alert-warning')
        .addClass('alert-success');

    if (!containerId) {
        alertElement.css({
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: '9999',
            maxWidth: '400px'
        });

        $('body').prepend(alertElement);

        setTimeout(function () {
            alertElement.fadeOut(300, function () {
                $(this).remove();
            });
        }, 3000);
    }
}

function showWarningAlert(message) {
    const alertElement = $('<div class="alert alert-warning"></div>');

    alertElement.html('<i class="fas fa-exclamation-triangle me-2"></i>' + message);

    alertElement.css({
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: '9999',
        maxWidth: '400px'
    });

    $('body').prepend(alertElement);

    setTimeout(function () {
        alertElement.fadeOut(300, function () {
            $(this).remove();
        });
    }, 3000);
}

function showErrorAlert(message, containerId = null) {
    const alertElement = containerId
        ? $('#' + containerId)
        : $('<div class="alert alert-danger"></div>');

    alertElement
        .html('<i class="fas fa-exclamation-circle me-2"></i>' + message)
        .removeClass('d-none alert-success alert-warning')
        .addClass('alert-danger');

    if (!containerId) {
        alertElement.css({
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: '9999',
            maxWidth: '400px'
        });

        $('body').prepend(alertElement);

        setTimeout(function () {
            alertElement.fadeOut(300, function () {
                $(this).remove();
            });
        }, 3000);
    }
}
// BOOKING FORM Scripts

// Adjust Date Picker
const departureDate = document.getElementById('departure_date');
const departureCalendar= document.querySelector('#bf-date svg');

departureCalendar.addEventListener('click', function () {
  departureDate.showPicker(); // Open the date picker
});

// Adjust return Date Picker
const returnDate = document.getElementById('return_date');
const returnCalendar = document.querySelector('#bf-return svg');

returnCalendar.addEventListener('click', function () {
  returnDate.showPicker(); // Open the date picker
});

// SELECT POPULAR ORIGINS AND DESTINATIONS
jQuery( document ).ready(function($) {

    // Cache selector
    const $returnDate = $('#bf-return')
    const reduceDepWidth = $('#bf-date'),
    reduceRetWidth = $('#bf-return');

    // Function to set visibility (keeps aria-hidden in sync)
    function setVisibility(show) {
        if (show) {
            // Use slideDown for animation; ensure element is visible at the end
            $returnDate.stop(true, true).slideDown(200, function() {
            $returnDate.attr('aria-hidden', 'false');
            });
        } else {
            $returnDate.stop(true, true).slideUp(200, function() {
            $returnDate.attr('aria-hidden', 'true');
            });
        }
    }

    // Initialize based on the checked radio at load
    var initial = $('input[name="showOption"]:checked').val();
    setVisibility(initial === 'bothways');

    // Listen for changes (works for keyboard and mouse)
    $('input[name="showOption"]').on('change', function () {
        var val = $(this).val();
        if(val === 'bothways'){            
            reduceDepWidth.css("width", "50%");
            reduceRetWidth.css("width", "50%");
        }else{
            reduceDepWidth.css("width", "100%");
        }
        setVisibility(val === 'bothways');        
    });

    // cities dropdown list
    const cities = [
        "Manila",
        "Baguio",
        "Batangas",
        "Bicol",
        "Bohol",
        "Cebu",
        "Cubao",
        "Pasay",
        "Paranaque Integrated Terminal",
        "Coron",
        "Legazpi",
        "Naga City",
        "Sorsogon",
        "Tuguegarao",
        "Vigan",
        "Aklan",
        "Angeles",
        "Alabang",
        "Bacolod",
        "Balibago",
        "Bolinao",
        "Boracay",
        "Bulacan",
        "Butuan",
        "Cagayan Valley",
        "Calapan",
        "Calbayog",
        "Cagayan de Oro",
        "Caticlan",
        "Capiz",
        "Daet",
        "Dagupan",
        "Dapitan",
        "Davao City",
        "Dipolog",
        "Dumaguete",
        "General Santos",
        "Getafe",
        "Ifugao",
        "Iligan",
        "Ilocos",
        "Iloilo City",
        "Iriga",
        "Kalibo",
        "La Union",        
        "Leyte",
        "Lucena",
        "Luzon",
        "Maasin",
        "Masbate",
        "Matnog",
        "Nasipit",
        "Negros Oriental",
        "Ormoc",
        "Palompon",
        "Pampanga",
        "Pangasinan",
        "Palwan",
        "Puerto Princesa",
        "Quezon City",
        "Romblon",
        "Roxas City",
        "Sagada",
        "Samar",
        "Sandakan",
        "San Fernando",
        "San Jose",
        "Siargao",
        "Siquijor",
        "Soccsksargen", 
        "Subic",
        "Surigao",
        "Odiongan",       
        "Olongapo",
        "Ormoc",
        "Ozamis",
        "Surigao",
        "Tabaco",
        "Tacloban",
        "Tagbilaran",
        "Taguig",
        "Tarlac",
        "Zamboanga"
    ];

    let activeInput = null;
    const $inputs = $('#booking-form input[type="text"]');
    const $allResults = $('.city-list');

    // Handle input focus/click
    $inputs.on('focus click', function() {
        $(this).val('');
        activeInput = $(this);
        const targetResults = $(`#${activeInput.data('target')}`);
        showAllCities(targetResults);
                
        // Hide other results
        $allResults.not(targetResults).hide();
    });

    // Handle input typing
    $inputs.on('input', function() {
        const searchTerm = $(this).val().toLowerCase();
        const targetResults = $(`#${activeInput.data('target')}`);
        
        if (searchTerm.length === 0) {
            showAllCities(targetResults);
        } else {
            updateResults(findTheMatches(searchTerm), targetResults);
        }
    });

    // Show all cities initially
    function showAllCities(target) {
        updateResults(cities, target);
        target.show();
    }

    // Update results display
    function updateResults(matches, target) {
        target.empty();
        
        matches.forEach(city => {
            target.append(
                $('<li>')
                    .text(city)
                    .click(() => {
                        activeInput.val(city);
                        target.hide();
                    })
            );
        });
    }
    
    // find the matches
    function findTheMatches(term){        
        const startsWithMatches = [];
        const containsMatches = [];
        let allMatches = [];
        // Split matches into priority groups
        cities.forEach(city => {
            const lowerCity = city.toLowerCase();
            if (lowerCity.startsWith(term)) {
                startsWithMatches.push(city);
            } else if (term.length > 0 && lowerCity.includes(term)) {
                containsMatches.push(city);
            }
        });

        // Combine results with priority order
        return allMatches = [...startsWithMatches, ...containsMatches];
    }

    // Hide results when clicking outside
    $(document).click(function(e) {
        if (!$(e.target).closest('input, .city-list').length) {
            $allResults.hide();
        }
    });
});

// Form Submit
jQuery( document ).ready(function($) {

    // Show date, Format
    const dep = new Date();
    dep.setDate(dep.getDate() + 6);
    $("#departure_date").val(new Date(dep).toISOString().substr(0, 10));

    // Show date, Format
    const ret = new Date();
    ret.setDate(ret.getDate() + 8);
    $("#return_date").val(new Date(ret).toISOString().substr(0, 10));

    // Swipe Button
    $('#field_swap').click(function(){
        let msfFrom = $('#origin').val(),
        msfTo = $('#destination').val();
        $('#origin').val(msfTo);
        $('#destination').val(msfFrom);
    });

    function validateField(field) {
        const value = $(field).val().trim();
        let isValid = true;

        if(value === '') {
            $(field).addClass('is-invalid');
            isValid = false;
        }else if(value.length < 4) {
            $(field).addClass('is-invalid');
            isValid = false;
        }else {
            $(field).removeClass('is-invalid');
        }
        return isValid;
    }

    // Booking submit
     $('#submit').on('click', function(e) {
        e.preventDefault();
        let formValid = true,
        bfOrigin = $('#origin').val(),
        bfDestination = $('#destination').val(),
        trip = $('input[name="showOption"]:checked').val(),
        bfDepDate = $('#departure_date').val(),
        bfRetDate = $('#return_date').val(),
        bfPeople = $('#people-count').val(),
        bfUrl = "https://search.booktickets.ph/en/travel/";

        // Validate origin
        if(!validateField('#origin')) {
            formValid = false;
        }

        // Validate destination
        if(!validateField('#destination')) {
            formValid = false;
        }

        // Same input
        if(bfOrigin === bfDestination){
            $('#destination').addClass('is-invalid');
            formValid = false;
        }

        // Match lowercase input
        bfOrigin = bfOrigin.replace(/\s/g , "-").toLowerCase();
        bfDestination = bfDestination.replace(/\s/g , "-").toLowerCase();

        if(formValid && trip === 'oneway') {            
            bfUrl += bfOrigin+"/"+bfDestination+"?date="+bfDepDate+"&people="+bfPeople+"&z=4346878&sub_id=booktickets.ph";
            window.open(bfUrl, '_blank');
        }else if(formValid && trip === 'bothways'){
            bfUrl += bfOrigin+"/"+bfDestination+"?date="+bfDepDate+"&date2="+bfRetDate+"&people="+bfPeople+"&z=4346878&sub_id=booktickets.ph";
            window.open(bfUrl, '_blank');
        } else{
            e.preventDefault();
        }
    });
})  

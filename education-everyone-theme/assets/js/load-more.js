jQuery(document).ready(function ($) {
    var initialContent = $('#reviewGrid').html(); // Store initial 6 posts
    var isExpanded = false;

    $('.load-more').on('click', function () {
        var button = $(this);

        if (!isExpanded) {
            var offset = parseInt(button.data('offset'));

            $.ajax({
                url: ajax_object.ajax_url,
                type: 'POST',
                data: {
                    action: 'load_more_reviews',
                    offset: offset
                },
                success: function (response) {
                    $('#reviewGrid').append(response);
                    button.data('offset', offset + 6);
                    button.text('Weniger Kommentare laden');
                    isExpanded = true;
                }
            });
        } else {
            // Load Less: restore original 6 posts
            $('#reviewGrid').html(initialContent);
            button.text('Weitere Kommentare laden');
            button.data('offset', 6); // reset offset
            isExpanded = false;
        }
    });
});
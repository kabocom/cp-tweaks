<?php

namespace Kabocom\CpTweaks;

use Statamic\Providers\AddonServiceProvider;

class ServiceProvider extends AddonServiceProvider
{
    // plain files, no build step: Statamic publishes them to public/vendor/cp-tweaks and loads them in the CP only
    protected $scripts = [
        __DIR__.'/../resources/js/cp-tweaks.js',
    ];

    protected $stylesheets = [
        __DIR__.'/../resources/css/cp-tweaks.css',
    ];
}

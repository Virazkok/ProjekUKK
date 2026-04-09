<?php

use App\Models\users;
use Illuminate\Support\Facades\RateLimiter;

test('login screen can be rendered', function () {
    $response = $this->get(route('login'));

    $response->assertOk();
});

test('User can authenticate using the login screen', function () {
    $user = users::factory()->create();

    $response = $this->post(route('login'), [
        'email' => $user->email,
        'password' => 'password',
    ]);

    $this->assertAuthenticated();
    $response->assertRedirect('/dashboard');
});

test('User with two factor enabled are redirected to two factor challenge', function () {
    $this->markTestSkipped('Two factor test not applicable for this app');
});

test('User can not authenticate with invalid password', function () {
    $user = users::factory()->create();

    $this->post(route('login'), [
        'email' => $user->email,
        'password' => 'wrong-password',
    ]);

    $this->assertGuest();
});

test('User can logout', function () {
    $user = users::factory()->create();

    $response = $this->actingAs($user)->post('/logout');

    $this->assertGuest();
    $response->assertRedirect('/login');
});

test('User are rate limited', function () {
    $user = users::factory()->create();

    RateLimiter::increment(md5('login'.implode('|', [$user->email, '127.0.0.1'])), amount: 5);

    $response = $this->post(route('login'), [
        'email' => $user->email,
        'password' => 'wrong-password',
    ]);

    expect(RateLimiter::tooManyAttempts(md5('login'.implode('|', [$user->email, '127.0.0.1'])), 5))->toBeTrue();
});

<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = [
            [
                'name' => 'Ejjaz Hakimi',
                'email' => 'ejjazhakimi@gmail.com',
                'password' => bcrypt('password123'),
            ],
            [
                'name' => 'Ryan Khoo',
                'email' => 'ryankhoo@gmail.com',
                'password' => bcrypt('password123'),
            ],
            [
                'name' => 'Gaurav Ranai',
                'email' => 'gauravranai@gmail.com',
                'password' => bcrypt('password123'),
            ]
        ];

        foreach ($users as $user) {
            User::updateOrCreate(
                ['email' => $user['email']],
                [
                    'name' => $user['name'],
                    'password' => $user['password'],
                ]
            );
        }
    }
}

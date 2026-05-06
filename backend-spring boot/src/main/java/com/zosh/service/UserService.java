package com.zosh.service;

import java.util.List;

import com.zosh.Exception.UserException;
import com.zosh.domain.USER_ROLE;
import com.zosh.model.User;

public interface UserService {

    User findUserProfileByJwt(String jwt) throws UserException;

    User findUserByEmail(String email) throws UserException;

    List<User> findAllUsers();

    List<User> findUsersByRole(USER_ROLE role);

    List<User> getAllCustomers();

    List<User> getAllRestaurantOwners();

    List<User> getPendingRestaurantOwners();

    void updatePassword(User user, String newPassword);

    void sendPasswordResetEmail(User user) throws UserException;

    void sendResetPasswordCode(String email) throws UserException;

    void resetPassword(String email, String code, String newPassword) throws UserException;
}
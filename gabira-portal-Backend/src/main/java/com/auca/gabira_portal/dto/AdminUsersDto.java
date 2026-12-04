package com.auca.gabira_portal.dto;

import java.util.List;

public class AdminUsersDto {
    private List<DonorSummaryDto> donors;
    private List<CharitySummaryDto> charities;
    private List<AdminSummaryDto> admins;

    public AdminUsersDto() {
    }

    public AdminUsersDto(List<DonorSummaryDto> donors, List<CharitySummaryDto> charities,
            List<AdminSummaryDto> admins) {
        this.donors = donors;
        this.charities = charities;
        this.admins = admins;
    }

    public List<DonorSummaryDto> getDonors() {
        return donors;
    }

    public void setDonors(List<DonorSummaryDto> donors) {
        this.donors = donors;
    }

    public List<CharitySummaryDto> getCharities() {
        return charities;
    }

    public void setCharities(List<CharitySummaryDto> charities) {
        this.charities = charities;
    }

    public List<AdminSummaryDto> getAdmins() {
        return admins;
    }

    public void setAdmins(List<AdminSummaryDto> admins) {
        this.admins = admins;
    }
}

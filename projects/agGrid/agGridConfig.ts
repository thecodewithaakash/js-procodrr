import { LicenseManager } from 'ag-grid-enterprise';
import { moduleRegistry } from 'ag-grid-community';
import { AllEnterpriseModules } from 'ag-grid-enterprise/modules/all-modules';


export const initialAgGridLicense = () => {
    LicenseManager.setLicenseKey(`your-license-key-here`);

    moduleRegistry.registerModules(AllEnterpriseModules);

}
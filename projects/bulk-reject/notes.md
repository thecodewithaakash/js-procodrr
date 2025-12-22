### Implement Bulk Reject Trades with React Query Invalidate & Success Banner**. 

### 📖 Description

Allow users to **bulk reject multiple trades** from the UI.

**This involves:**

  * Coordinating with the Backend  team to confirm the correct **Bulk Reject API endpoint and payload**.
  * Implementing the POST request using **React Query mutation**.
  * Update Monetary/Customer store on a successful action.
  * **Invalidating** and refetching the relevant trade query to refresh the AG Grid.
  * Displaying a success message/banner with a count of successfully accepted trades.

  * **Post/Actions:**

    ```
    post(/actions): action = Reject Monetary orders
    ```

  * **Sample Payload:**

    ```json
    {
      "orderType": "monetary",
      "action": "reject",
      "channel": "DSCC",
      "rejectedFields": [
        {
          "rejectReasonCode": "002",
          "comment": "Record Type Missing/Invalid"
        }
      ]
    }
    ```

### Acceptance Criteria
- Build a global state for reject with Zustand & react query key 
Confirm bulk Reject API with Backend API
    - Coordinate with TSV to: confirm existence of bulk trade Reject API.
    - Determine: Required payload format, supported update actions, Structure of the response
    - Confirm which query key (trades, stucktrades, etc.) needs to be invalidated

Implementation: Frontend Logic & UI Call the bulk update endpoint via React Query useMutation.
On success:
- Invalidate the relevant trade query (e.g., queryClient.invalidateQueries('trades'))
- Refetch updated trade data to reflect changes in the AG Grid.
Update the Monet UI/Zustand store on successful action.
- Display a success banner.
